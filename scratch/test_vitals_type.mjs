import { getMcpClient } from "./src/lib/mcp.js";
import 'dotenv/config'"';

async function main() {
    try {
        const client = await getMcpClient();
        console.log("Validating LCP Property...");
        const response = await client.callTool({
            name: "query-run",
            arguments: {
                query: {
                    kind: "DataVisualizationNode",
                    source: {
                        kind: "HogQLQuery",
                        query: "SELECT properties.$web_vitals_lcp_value, typeof(properties.$web_vitals_lcp_value) as lcp_type FROM events WHERE event = '$web_vitals' AND properties.$web_vitals_lcp_value IS NOT NULL LIMIT 5"
                    }
                }
            }
        });
        
        console.log(JSON.stringify(response, null, 2));

    } catch (e) {
        console.error("FATAL:", e);
    }
}
main();
