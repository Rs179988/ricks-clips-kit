#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerAssetTools } from './tools/assetTools.js';
import { registerCameraTools } from './tools/cameraTools.js';
import { registerQaTools } from './tools/qaTools.js';
import { registerSceneTools } from './tools/sceneTools.js';

const server = new McpServer({
  name: 'ai-video-studio-mcp',
  version: '0.1.0',
});

registerSceneTools(server);
registerCameraTools(server);
registerAssetTools(server);
registerQaTools(server);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('ai-video-studio-mcp v0.1.0 running on stdio');
}

main().catch((err) => {
  console.error('Fatal error in ai-video-studio-mcp:', err);
  process.exit(1);
});
