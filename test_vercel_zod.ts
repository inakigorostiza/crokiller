import { croAgentTools } from "./src/lib/agent/tools.ts";
import { zodToJsonSchema } from "@ai-sdk/provider-utils";
const schema = zodToJsonSchema(croAgentTools.execute_hogql_query.parameters);
console.log("Vercel's zodToJsonSchema output:", JSON.stringify(schema, null, 2));
