import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { croAgentTools } from "@/lib/agent/tools";
import { SYSTEM_PROMPT } from "@/lib/agent/prompts";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1. Slack URL Verification Challenge
        if (body.type === "url_verification") {
            return new Response(body.challenge, { status: 200 });
        }

        // 2. Handle Event (e.g. app_mention)
        // To avoid retry loops, we also ignore messages from bots
        if (body.event && body.event.type === "app_mention" && !body.event.bot_id) {
            const channel = body.event.channel;
            const text = body.event.text.replace(/<@[A-Z0-9]+>/g, "").trim();

            // Fire and forget so Slack doesn't timeout (requires 3s acknowledgment)
            processSlackMessage(channel, text).catch(console.error);

            return new Response("OK", { status: 200 });
        }

        return new Response("OK", { status: 200 });
    } catch (error) {
        console.error("Slack webhook error:", error);
        return new Response("Error", { status: 500 });
    }
}

async function processSlackMessage(channel: string, prompt: string) {
    const token = process.env.SLACK_BOT_TOKEN;
    if (!token) {
        console.error("SLACK_BOT_TOKEN is missing");
        return;
    }

    try {
        // Send a "thinking" message so the user knows the agent received it
        await fetch("https://slack.com/api/chat.postMessage", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({
                channel,
                text: ":sparkles: _Agent is connecting to PostHog DW and analyzing..._"
            })
        });

        const result = await generateText({
            model: openai("gpt-4o"),
            system: SYSTEM_PROMPT + "\n\nIMPORTANT: Format your response using Slack mrkdwn (use *bold* instead of **, _italics_ instead of *, etc) instead of standard Markdown.",
            prompt,
            tools: croAgentTools,
            maxSteps: 5,
        });

        // Send final analysis back to the Slack channel
        await fetch("https://slack.com/api/chat.postMessage", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({
                channel,
                text: result.text
            })
        });
    } catch (error) {
        console.error("Slack processing error", error);
        await fetch("https://slack.com/api/chat.postMessage", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({
                channel,
                text: ":warning: _Encountered an error while querying PostHog DW._"
            })
        });
    }
}
