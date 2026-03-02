import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";

const parameters = z.object({
    hogql_query: z.string().describe("The HogQL query String to be executed.")
});

console.log(JSON.stringify(zodToJsonSchema(parameters), null, 2));
