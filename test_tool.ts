import { croAgentTools } from "./src/lib/agent/tools.ts";
console.log("Is parameters a ZodObject?", croAgentTools.execute_hogql_query.parameters._def?.typeName);
console.log("Keys:", Object.keys(croAgentTools.execute_hogql_query.parameters));
