import { tool } from "ai";
import { z } from "zod";
import * as cheerio from "cheerio";
import { getMcpClient } from "../mcp";

export const execute_hogql_query = tool({
    description: "Execute any HogQL query against PostHog's data warehouse.",
    parameters: z.object({
        hogql_query: z.string().describe("The HogQL query String to be executed.")
    }),
    execute: async ({ hogql_query }) => {
        try {
            console.log("EXECUTING HOGQL:", hogql_query);
            const client = await getMcpClient();
            const response = await client.callTool({
                name: "query-run",
                arguments: {
                    query: {
                        kind: "DataVisualizationNode",
                        source: {
                            kind: "HogQLQuery",
                            query: hogql_query
                        }
                    }
                }
            });
            if (response.isError) {
                const errorMessage = (response.content as any[]).map((c: any) => c.text).join('\n');
                console.error("MCP Execution Error:", errorMessage);
                return { _error: errorMessage || "MCP execution returned an error" };
            }
            return JSON.parse(JSON.stringify(response));
        } catch (e: any) {
            console.error("HogQL Execution Error:", e);
            return { _error: e?.message || "Failed to execute HogQL query via MCP" };
        }
    },
});

export const ingest_page_source = tool({
    description: "Fetch the live HTML/CSS/JS of a target URL to map out DOM elements.",
    parameters: z.object({
        url: z.string().describe("The full URL of the landing page to ingest")
    }),
    execute: async ({ url }) => {
        try {
            // Ensure URL has protocol
            let targetUrl = url;
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                targetUrl = `https://${url}`;
            }

            const res = await fetch(targetUrl);
            if (!res.ok) throw new Error(`HTTP ${res.status} when fetching ${targetUrl}`);

            const html = await res.text();
            const $ = cheerio.load(html);

            // Remove scripts and styles for safer/cleaner LLM context
            $("script, style, noscript, svg, iframe").remove();
            const cleanHtml = $("body").html() || "";
            const textContent = cleanHtml.slice(0, 15000); // Truncate if too long

            return { url, extracted_html: textContent, _note: "Content stripped of scripts/styles and truncated to 15k chars for Context Limits." };
        } catch (e: any) {
            console.error("ingest_page_source Error:", e);
            return { _error: e?.message || "Failed to fetch DOM source" };
        }
    },
});

export const croAgentTools = {
    execute_hogql_query,
    ingest_page_source
};
