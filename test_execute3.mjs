import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const mcpUrl = process.env.POSTHOG_MCP_URL || "https://mcp-eu.posthog.com/mcp";
const personalApiKey = process.env.POSTHOG_API_KEY;

async function run() {
    const query = "SELECT properties.$entry_pathname, COUNT(*) as total_sessions, ROUND(countIf(properties.$is_bounce = 'true') / COUNT(*) * 100, 2) AS bounce_rate FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 30 DAY GROUP BY properties.$entry_pathname HAVING total_sessions > 10 ORDER BY bounce_rate DESC LIMIT 3";
    
    // Instead of using the MCP Client which is heavy, let's just use the query API if needed.
    // Wait, the client SDK works, let's just use the same JS code as the MCP Client but without TS compilation overhead.
    // Or I'll just use the JS compiled tool.
}
run();
