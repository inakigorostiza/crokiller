import { execute_hogql_query } from "./src/lib/agent/tools";

async function run() {
    try {
        console.log("Testing UTM campaign query...");
        const result = await execute_hogql_query.execute({
            hogql_query: "SELECT properties.$utm_campaign, COUNT(DISTINCT properties.$session_id) as total_sessions FROM events WHERE properties.$utm_campaign IS NOT NULL AND timestamp >= now() - INTERVAL 30 DAY GROUP BY properties.$utm_campaign ORDER BY total_sessions DESC LIMIT 10"
        }, { toolCallId: "test", messages: [] });
        console.log("RESULT SUCCESS:", JSON.stringify(result, null, 2));
    } catch (e: any) {
        console.error("RESULT ERROR:", e.message);
    }
}

run();
