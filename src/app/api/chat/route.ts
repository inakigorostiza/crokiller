import { openai } from "@ai-sdk/openai";
import { streamText, Message } from "ai";
import { croAgentTools } from "@/lib/agent/tools";
import { SYSTEM_PROMPT } from "@/lib/agent/prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
    try {
        let { messages } = await req.json();

        // Sanitize messages to fix Vercel AI SDK validation error:
        // '"tool_result" parts expect an object with a "toolCallId", "toolName", "args", and "result" property.'
        messages = messages.map((m: any) => {
            if (m.role === 'assistant' && m.toolInvocations) {
                m.toolInvocations = m.toolInvocations.map((ti: any) => {
                    if (ti.state === 'call' || !('result' in ti)) {
                        return { ...ti, state: 'result', result: { _error: "Tool execution was interrupted or did not return a result." } };
                    }
                    return ti;
                });
            }
            return m;
        });

        const result = await streamText({
            model: openai("gpt-4o"),
            messages,
            system: SYSTEM_PROMPT,
            tools: croAgentTools,
            maxSteps: 5,
        });

        return result.toDataStreamResponse();
    } catch (error: any) {
        console.error("Chat API Error:", error);
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }
}
