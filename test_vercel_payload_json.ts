import { tool, jsonSchema } from "ai";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

const test_tool = tool({
    description: "Test tool",
    parameters: jsonSchema<{ test_string: string }>({
        type: "object",
        properties: {
            test_string: { type: "string" }
        },
        required: ["test_string"],
        additionalProperties: false
    }),
    execute: async (args) => { return args.test_string; }
});

const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
    if (input && input.toString().includes("api.openai.com")) {
        try {
            const body = JSON.parse(init?.body as string);
            console.log(JSON.stringify(body.tools, null, 2));
        } catch(e) {}
    }
    return originalFetch(input, init);
};

async function run() {
    const result = streamText({
        model: openai("gpt-4o"),
        prompt: "Use the test tool",
        tools: { test_tool }
    });
    await result.text;
}

run().catch(() => {});
