---
icon: material/medal
---

# Mission 2: Search and Navigate Flows with MCP

## Goal
Use Codex and the `wxcc` MCP server to locate flows, inspect their contents, and explain how a flow behaves without opening every flow manually.

## Story
Your team needs to find where a queue is used and understand an unfamiliar flow before changing it. MCP can search the tenant, retrieve flow definitions, and summarize or trace a path through the flow.

## Build
1. Ask Codex to list flows and return a compact table with flow name, ID, type, and available timestamps. Ask it to search for a distinctive name fragment and report the matching flows.
2. Choose one result and retrieve its details. Ask Codex to summarize the customer journey, key activities, branches, and queues in plain language.
3. Search the tenant for flows that reference a specific queue or other known value. Ask Codex to identify the matching flow and activity. Have it show evidence from the returned flow definitions rather than infer a match from names alone.
4. Ask Codex to trace a sample path through the flow (for example, a caller selecting menu option 0). Record the resulting activities and destination.

## Prompts to try
<span class="copy-static" data-copy-text="Use the wxcc MCP server to search flows whose names contain &quot;&lt;term&gt;&quot;. Return name, ID, flow type, and timestamps in a table."><span class="copy" title="Click to copy!"></span></span>
```text
Use the wxcc MCP server to search flows whose names contain "<term>". Return name, ID, flow type, and timestamps in a table.
```

<span class="copy-static" data-copy-text="Find flows that reference the queue &quot;&lt;existing queue name&gt;&quot;. Inspect matching flows and tell me the activity where it is used."><span class="copy" title="Click to copy!"></span></span>
```text
Find flows that reference the queue "<existing queue name>". Inspect matching flows and tell me the activity where it is used.
```

<span class="copy-static" data-copy-text="Summarize flow &lt;flow ID&gt; as a numbered customer journey. Then trace the path when the caller selects option 0."><span class="copy" title="Click to copy!"></span></span>
```text
Summarize flow <flow ID> as a numbered customer journey. Then trace the path when the caller selects option 0.
```

Use values that exist in your lab organization. Do not treat a name-only search as proof that a configuration value is referenced inside a flow.

## Checkpoint
You can identify a matching flow, explain its important branches, and point to the activity using a specified queue or value. Capture the prompt and result for review.
