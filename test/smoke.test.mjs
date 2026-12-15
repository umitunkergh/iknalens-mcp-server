import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverPath = path.resolve(__dirname, '../src/index.js');

function runMcpSmokeTest() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [serverPath], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let buffer = '';
    const pending = new Map();
    let stderrOutput = '';

    child.stderr.on('data', (chunk) => {
      stderrOutput += chunk.toString('utf8');
    });

    child.stdout.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const msg = JSON.parse(trimmed);
          if (msg.id !== undefined && pending.has(msg.id)) {
            const { res, rej } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) {
              rej(new Error(JSON.stringify(msg.error)));
            } else {
              res(msg.result);
            }
          }
        } catch (err) {
          rej(new Error(`Invalid JSON on stdout: ${trimmed} (${err.message})`));
        }
      }
    });

    child.on('error', reject);

    let nextId = 1;
    function sendRequest(method, params = {}) {
      const id = nextId++;
      return new Promise((res, rej) => {
        pending.set(id, { res, rej });
        child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
      });
    }

    function sendNotification(method, params = {}) {
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
    }

    (async () => {
      try {
        const initRes = await sendRequest('initialize', {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: { name: 'smoke-test', version: '1.0.0' }
        });
        assert.equal(initRes.serverInfo.name, 'iknalens-mcp-server');

        sendNotification('notifications/initialized');

        const toolsRes = await sendRequest('tools/list');
        const toolNames = toolsRes.tools.map((t) => t.name).sort();
        assert.deepEqual(toolNames, [
          'decode_objection',
          'get_industry_playbook',
          'get_magnet_framework',
          'list_industries'
        ]);

        const decodeRes = await sendRequest('tools/call', {
          name: 'decode_objection',
          arguments: {
            objection: 'Your price is too high compared to competitors',
            industry: 'manufacturing',
            language: 'en'
          }
        });
        const decoded = JSON.parse(decodeRes.content[0].text);
        assert.equal(decoded.industry.id, 'manufacturing');
        assert.equal(decoded.objectionCategory.id, 'price_budget');
        assert.ok(decoded.icebergAnalysis.realDecisionLock.length > 10);
        assert.ok(decoded.fiveW1HMap.who.length > 5);

        const listRes = await sendRequest('tools/call', {
          name: 'list_industries',
          arguments: { language: 'tr' }
        });
        const industries = JSON.parse(listRes.content[0].text);
        assert.ok(industries.count >= 20, `Expected >= 20 industries, got ${industries.count}`);

        const playbookRes = await sendRequest('tools/call', {
          name: 'get_industry_playbook',
          arguments: { industry: 'technology', language: 'en' }
        });
        const playbook = JSON.parse(playbookRes.content[0].text);
        assert.equal(playbook.id, 'technology');
        assert.ok(playbook.sampleObjections.length >= 3);

        const magnetRes = await sendRequest('tools/call', {
          name: 'get_magnet_framework',
          arguments: { language: 'tr' }
        });
        const magnet = JSON.parse(magnetRes.content[0].text);
        assert.ok(magnet.title.includes('Değer Odaklı Satış®'));
        assert.ok(magnet.title.includes('MAGNET Modeli®'));

        child.kill();
        console.log('ALL SMOKE TESTS PASSED:', {
          tools: toolNames,
          industriesCount: industries.count,
          stderr: stderrOutput.trim()
        });
        resolve();
      } catch (err) {
        child.kill();
        reject(err);
      }
    })();
  });
}

runMcpSmokeTest().catch((err) => {
  console.error('SMOKE TEST FAILED:', err);
  process.exit(1);
});
