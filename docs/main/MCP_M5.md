---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

This mission requires configuration created in the following missions:

1. **<span style="color: green;">Mission 1: Setup MCP for Webex Contact Center</span>**
2. **<span style="color: green;">Mission 3: Create a New Flow with MCP</span>** (recommended; use its flow draft for the patch exercise)

---

# Mission 5: Design and Patch Flows by Code

## Story

The team wants to make a focused change to an existing flow without rebuilding it. You will inspect the draft, discover the relevant activity schema and tenant choices, patch only the requested properties, and validate the result.

## Call Flow Overview

`Get draft → Discover activity and choices → Patch selected nodes → Validate → Review in Flow Designer`

## Mission Details

Your mission is to:

1. Change the welcome prompt in a draft flow.
2. Change one queue destination to another valid tenant queue while preserving menu options and unrelated behavior.
3. Validate and verify the patch.

### Preconfigured Elements

- The `wxcc` MCP server is connected in Codex.
- A draft flow with a Play Message and Queue Contact activity is available (Mission 3 flow or another lab draft).
- Identify a second existing queue in your tenant before requesting the change.

## Build

1. Retrieve the current draft and ask Codex to summarize the target nodes and their current values. Record the welcome text, queue destination, and menu output conditions.
2. Ask Codex to describe the Play Message and Queue Contact activities. Resolve the target queue through the MCP choices tool so the patch uses an organization-valid value.
3. Request a narrow patch. Replace the placeholders below with the actual draft ID and tenant queue:

    <span class="copy-static" data-copy-text="Update the current draft of flow &lt;flow ID&gt; only.&#10;Change the welcome text to &quot;Welcome to the contact center demo.&quot;&#10;Change the destination of the Queue Contact activity reached from menu option 2 to the existing &lt;new queue name&gt; queue.&#10;Keep the menu options, other nodes, connections, and all unrelated properties unchanged.&#10;First retrieve the current draft, inspect the activity definitions and resolve the queue choice. Apply a minimal patch, then report exactly which node properties changed. Do not publish."><span class="copy" title="Click to copy!"></span></span>
    ```text
    Update the current draft of flow <flow ID> only.
    Change the welcome text to "Welcome to the contact center demo."
    Change the destination of the Queue Contact activity reached from menu option 2 to the existing <new queue name> queue.
    Keep the menu options, other nodes, connections, and all unrelated properties unchanged.
    First retrieve the current draft, inspect the activity definitions and resolve the queue choice. Apply a minimal patch, then report exactly which node properties changed. Do not publish.
    ```

4. Retrieve the draft again and compare it with the values recorded in step 1. Confirm the new prompt and queue are present and unrelated menu branches remain unchanged.
5. Validate the persisted draft with MCP. If validation reports errors, inspect the details, make a corrective patch, and validate again.
6. Open the draft in Flow Designer and review the canvas and activity configuration.

## Testing

- The saved draft contains the requested prompt and valid queue destination.
- The menu options and unrelated nodes/edges remain as before.
- Validation has no errors, or any unresolved issue is documented.
- The flow remains an unpublished draft after this mission.

**<details><summary>Good to Know <span style="color: orange;">[Optional]</span></summary>**

- Flow MCP supports full draft save and partial patch operations. A minimal patch reduces the chance of replacing unrelated configuration.
- ActivityV2 definitions expose inputs, outputs, and output ports; choice resolution provides organization-specific values.
- FlowV2 payloads can be authored or inspected as structured data, while the Flow Designer canvas provides a human-readable review.
- Publishing remains a human-controlled Flow Designer step in this lab.
</details>

<p style="text-align:center"><strong>Congratulations, you have patched and validated a flow draft by code! 🎉</strong></p>
