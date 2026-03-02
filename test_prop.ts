import { croAgentTools } from "./src/lib/agent/tools.ts";
const shape = croAgentTools.execute_hogql_query.parameters._def.shape();
console.log("Property _def typeName:", shape.hogql_query._def.typeName);
