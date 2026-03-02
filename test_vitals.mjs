import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { getMcpClient } from "./src/lib/mcp.ts";

async function run() {
    const client = await getMcpClient();
    const result = await client.callTool({
        name: "query-run",
        arguments: {
            query: {
                 kind: "DataVisualizationNode",
                 source: {
                     kind: "HogQLQuery",
                     query: "SELECT properties.$current_url, AVG(toFloat(properties.$web_vitals_lcp_value)) as avg_lcp FROM events WHERE event = '$web_vitals' AND timestamp >= now() - INTERVAL 30 DAY GROUP BY properties.$current_url ORDER BY avg_lcp DESC LIMIT 3"
                 }
            }
        }
    });
    console.log(JSON.stringify(result, null, 2));
    process.exit(0);
}
run();
