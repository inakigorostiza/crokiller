import { getMcpClient } from "./src/lib/mcp.ts";

async function main() {
    try {
        const client = await getMcpClient();
        const tools = await client.listTools();
        console.log(JSON.stringify(tools, null, 2));
    } catch(e) {
        console.error(e);
    }
}
main();
