import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const projectId = "131629"; // extracted from the local test logs
const url = `https://eu.posthog.com/api/projects/${projectId}/query`;
const token = process.env.POSTHOG_API_KEY;

async function run() {
    const queryPayload = {
        kind: "HogQLQuery",
        query: "SELECT properties.$entry_pathname, COUNT(*) as total_sessions, ROUND(countIf(properties.$is_bounce = 'true') / COUNT(*) * 100, 2) AS bounce_rate FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 30 DAY GROUP BY properties.$entry_pathname HAVING total_sessions > 10 ORDER BY bounce_rate DESC LIMIT 3"
    };

    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ query: queryPayload })
    });

    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
}

run();
