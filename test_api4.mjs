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
                     query: "SELECT properties.$entry_pathname, COUNT(DISTINCT properties.$session_id) as total_sessions, ROUND(countIf(properties.$session_duration < 10) / COUNT(DISTINCT properties.$session_id) * 100, 2) AS bounce_rate FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 30 DAY GROUP BY properties.$entry_pathname HAVING total_sessions > 10 ORDER BY bounce_rate DESC LIMIT 3"
                 }
            }
        }
    });
    console.log(JSON.stringify(result, null, 2));
    process.exit(0);
}
run();
