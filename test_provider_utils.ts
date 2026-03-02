import { croAgentTools } from "./src/lib/agent/tools.ts";
import { zodToJsonSchema } from "zod-to-json-schema";
import { z } from "zod";

const schema = zodToJsonSchema(croAgentTools.execute_hogql_query.parameters);
console.log(JSON.stringify(schema, null, 2));
