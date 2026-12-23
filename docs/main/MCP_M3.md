---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

This mission requires configuration created in the following missions:

1. **<span style="color: green;">Mission 1: Setup MCP for Webex Contact Center</span>**

---

# Mission 3: Create a New Flow with MCP

## Story

Build a simple voice greeting and routing flow from a written requirement. Codex will use the MCP server to discover the flow template, activity definitions, event specifications, and organization-specific choices before creating a draft.

## Call Flow Overview

`Start Flow → Play welcome message → Menu → Queue Contact (option 1 or 2)`

## Mission Details

Your mission is to:

1. Create a uniquely named voice flow draft with a welcome message and a two-option menu.
2. Route each menu option to a valid queue in your tenant.
3. Validate the draft and inspect it in Flow Designer.

### Preconfigured Elements

- The `wxcc` MCP server is connected in Codex.
- Use queues that already exist in your lab organization. MCP can resolve valid choices; do not invent queue IDs.
- Creating a draft does not publish or attach it to an entry point.

## Build

1. Ask Codex to discover the flow template and the definitions for the activities needed: Start Flow, Play Message, Menu, and Queue Contact. Ask it to inspect event specifications and resolve the available queues before authoring.
2. Give Codex this requirement, replacing the queue placeholders with valid tenant queue names:

    <span class="copy-static" data-copy-text="Create a new Voice flow draft named MCP_Welcome_&lt;your initials or attendee ID&gt;.&#10;It starts with a short text-to-speech welcome: &quot;Welcome to our support line.&quot;&#10;Then present a two-option menu: press 1 for Sales and press 2 for Support.&#10;Route option 1 to the existing &lt;Sales queue name&gt; queue and option 2 to the existing &lt;Support queue name&gt; queue.&#10;Use the flow template, discover the required activity schemas and output-port conditions, resolve organization-specific choices, and create the draft. Do not publish it. Report the flow ID and the activities and connections created."><span class="copy" title="Click to copy!"></span></span>
    ```text
    Create a new Voice flow draft named MCP_Welcome_<your initials or attendee ID>.
    It starts with a short text-to-speech welcome: "Welcome to our support line."
    Then present a two-option menu: press 1 for Sales and press 2 for Support.
    Route option 1 to the existing <Sales queue name> queue and option 2 to the existing <Support queue name> queue.
    Use the flow template, discover the required activity schemas and output-port conditions, resolve organization-specific choices, and create the draft. Do not publish it. Report the flow ID and the activities and connections created.
    ```

3. If Codex needs a connector, prompt, or queue choice that is not available, inspect the activity definition and choices, then revise the request using values returned by MCP.
4. Ask Codex to validate the created flow and summarize any errors or warnings. Resolve validation errors before proceeding.
5. In Flow Designer, open the new draft by name or ID, refresh the canvas, and visually inspect the node order, menu branches, prompt text, and queue destinations.

## Testing

- Confirm the flow appears in flow search and can be retrieved by its ID.
- Confirm validation succeeds, or record any remaining warnings and their cause.
- Confirm the canvas matches the requested two-option routing. Do not publish or map the draft as part of this mission.

**<details><summary>Good to Know <span style="color: orange;">[Optional]</span></summary>**

- The MCP authoring model uses FlowV2 for the flow and ActivityV2 definitions for activities. Output connections should use the conditions returned by the activity definition.
- A concise requirement helps, but schemas and tenant-specific choices should be discovered rather than guessed.
- The Flow Designer canvas remains useful for human review and visual inspection.
</details>

<p style="text-align:center"><strong>Congratulations, you have created and validated a new flow draft with MCP! 🎉</strong></p>
