import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";

const mcpUrl = process.env.POSTHOG_MCP_URL || "https://mcp-eu.posthog.com/mcp";
const personalApiKey = process.env.POSTHOG_API_KEY;

export async function getMcpClient(): Promise<Client> {
    if (!personalApiKey) {
        console.warn("WARNING: POSTHOG_API_KEY is not set. Tools requiring PostHog MCP will fail.");
    }

    const transport = new SSEClientTransport(new URL(mcpUrl), {
        requestInit: {
            headers: {
                "Authorization": `Bearer ${personalApiKey}`,
            }
        }
    });

    const client = new Client(
        { name: "cro-killer-agent", version: "1.0.0" },
        { capabilities: {} }
    );

    await client.connect(transport);

    return client;
}
