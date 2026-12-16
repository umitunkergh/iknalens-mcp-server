# IknaLens MCP Server

An open-source Model Context Protocol (MCP) server for **B2B sales objection decoding**, **Iceberg root-cause analysis**, **5W1H structural mapping**, and **20+ industry playbooks** powered by **Değer Odaklı Satış®** (Value-Driven Sales) and **MAGNET Modeli®** by [Ümit ÜNKER](https://www.umitunker.com).

Zero API keys required. Runs locally over `stdio` for Claude Desktop, Cursor, VS Code, Windsurf, and Antigravity.

## Available Tools

| Tool | Description |
| :--- | :--- |
| `decode_objection` | Breaks down any buyer objection into Iceberg Root-Cause Analysis, a 5W1H structural map, and a 3-part response framework (`clarifyingQuestion`, `valueReframe`, `nextStepCommitment`). Supports English (`en`) and Turkish (`tr`). |
| `list_industries` | Lists all 22 B2B industry contexts supported by IknaLens with decision-maker roles and sample objections. |
| `get_industry_playbook` | Returns the full buyer persona, KPIs, risk triggers, industry jargon, and sample objections for a given industry (`technology`, `manufacturing`, `finance`, `health`, `retail`, `realestate`, `logistics`, etc.). |
| `get_magnet_framework` | Returns the core pillars of **Değer Odaklı Satış®** and **MAGNET Modeli®** with official IknaLens links. |

## Quick Start

### 1. Run with `npx` (recommended)

```bash
npx -y iknalens-mcp-server
```

### 2. Claude Desktop / Cursor / Antigravity Config (`npx`)

Add to your `mcpServers` JSON configuration:

```json
{
  "mcpServers": {
    "iknalens": {
      "command": "npx",
      "args": ["-y", "iknalens-mcp-server"]
    }
  }
}
```

### 3. Run from local clone

```bash
git clone https://github.com/umitunkergh/iknalens-mcp-server.git
cd iknalens-mcp-server
npm install
npm start
```

### 3. Docker

```bash
docker build -t iknalens-mcp-server .
docker run -i --rm iknalens-mcp-server
```

## Example Usage

Ask your AI assistant:

> *"Use `decode_objection` for the buyer phrase 'Your price is too high compared to competitors' in the `manufacturing` industry."*

It returns the surface vs. hidden concern, the real decision lock, the 5W1H stakeholder/risk map, and an industry-native response structure anchored in **Değer Odaklı Satış®** and **MAGNET Modeli®**.

## Official IknaLens Links

- **Web App (No Sign-Up Test):** https://iknalens.umitunker.com/?lang=en
- **Chrome Extension:** https://chromewebstore.google.com/detail/cldhcoioeeiopifnikgcpnaedcgpdcim
- **Windows App (Microsoft Store):** https://apps.microsoft.com/detail/9NXFBJKVCBCR
- **Product Hunt:** https://www.producthunt.com/products/iknalens
- **Author & Methodology:** https://www.umitunker.com

## License

MIT — Copyright (c) 2026 Ümit ÜNKER (TEDi Eğitim Danışmanlık)
