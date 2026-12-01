export type { AuthInfo, McpRequestContext } from '@modelcontextprotocol/server';
export { type CreateNazarMcpHttpHandlerOptions, createNazarMcpHttpHandler } from './http';
export { describeError, McpToolError, type McpToolErrorCode } from './lib/errors';
export { type McpLogEvent, type McpLogger, silentLogger, stderrLogger } from './lib/logger';
export type { AnyToolDefinition, ToolContext, ToolDefinition } from './lib/tool';
export {
  type CreateNazarMcpServerOptions,
  createNazarMcpServer,
  SERVER_INSTRUCTIONS,
  SERVER_NAME,
  SERVER_VERSION,
} from './server';
export { resolveClientOptions, type StdioEnvironment, serveNazarStdio } from './stdio';
export { allTools, coreTools, reportTools } from './tools';
