#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  decodeObjection,
  getIndustryPlaybook,
  getMagnetFramework,
  listIndustries
} from './engine.js';

const server = new McpServer({
  name: 'iknalens-mcp-server',
  version: '1.0.0'
});

server.tool(
  'decode_objection',
  'Analyze a B2B buyer objection using IknaLens Iceberg Root-Cause Analysis, 5W1H structural mapping, and Değer Odaklı Satış® / MAGNET Modeli® response scripts across 20+ industries.',
  {
    objection: z
      .string()
      .min(3)
      .describe('Exact buyer objection phrase, email quote, or hesitation.'),
    industry: z
      .string()
      .optional()
      .describe('Optional industry id or name (e.g. "technology", "manufacturing", "finance", "general").'),
    language: z
      .enum(['en', 'tr'])
      .optional()
      .describe('Output language: "en" (default) or "tr".')
  },
  async ({ objection, industry, language }) => {
    try {
      const result = decodeObjection({
        objection,
        industry: industry || 'general',
        language: language || 'en'
      });
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2)
          }
        ]
      };
    } catch (error) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Error decoding objection: ${error instanceof Error ? error.message : String(error)}`
          }
        ]
      };
    }
  }
);

server.tool(
  'list_industries',
  'List all 20+ B2B industry contexts supported by IknaLens with their IDs, decision-maker profiles, and sample objections.',
  {
    language: z
      .enum(['en', 'tr'])
      .optional()
      .describe('Output language: "en" (default) or "tr".')
  },
  async ({ language }) => {
    const result = listIndustries(language || 'en');
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

server.tool(
  'get_industry_playbook',
  'Get the full B2B buyer persona, KPIs, risk triggers, jargon, and sample objections for a specific industry in IknaLens.',
  {
    industry: z
      .string()
      .min(1)
      .describe('Industry id or name (e.g. "manufacturing", "health", "retail", "technology").'),
    language: z
      .enum(['en', 'tr'])
      .optional()
      .describe('Output language: "en" (default) or "tr".')
  },
  async ({ industry, language }) => {
    const result = getIndustryPlaybook({
      industry,
      language: language || 'en'
    });
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

server.tool(
  'get_magnet_framework',
  'Get an overview of Değer Odaklı Satış® (Value-Driven Sales) and MAGNET Modeli® created by Ümit ÜNKER, with official IknaLens links.',
  {
    language: z
      .enum(['en', 'tr'])
      .optional()
      .describe('Output language: "en" (default) or "tr".')
  },
  async ({ language }) => {
    const result = getMagnetFramework(language || 'en');
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('IknaLens MCP Server running on stdio');
}

main().catch((err) => {
  console.error('Fatal error starting IknaLens MCP Server:', err);
  process.exit(1);
});
