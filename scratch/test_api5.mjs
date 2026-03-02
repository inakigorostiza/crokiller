import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const projectId = "131629";
const url = `https://eu.posthog.com/api/projects/${projectId}/query`;
const token = process.env.POSTHOG_API_KEY;

async function run() {
    const queryPayload = {
        kind: "HogQLQuery",
        query: "SELECT extract(properties.$current_url, 'utm_campaign=([^&]+)') as utm_campaign, COUNT(DISTINCT properties.$session_id) as total_sessions FROM events WHERE properties.$current_url LIKE '%utm_campaign%' AND timestamp >= now() - INTERVAL 30 DAY GROUP BY utm_campaign ORDER BY total_sessions DESC LIMIT 10"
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
