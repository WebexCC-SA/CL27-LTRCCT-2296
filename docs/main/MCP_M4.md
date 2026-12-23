---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

This mission requires configuration created in the following missions:

1. **<span style="color: green;">Mission 1: Setup MCP for Webex Contact Center</span>**
2. **<span style="color: green;">Mission 3: Create a New Flow with MCP</span>** (recommended; alternatively use a flow with at least two versions)

---

# Mission 4: Audit Flow Version Changes

## Story

A caller ID or routing destination changed between published versions, and the team needs a quick audit: what changed, where it changed, and what the available version metadata says. MCP can retrieve versions for comparison; Codex can produce a readable diff from the returned flow definitions.

## Call Flow Overview

This is a read-only investigation: `List/search flow → Get earlier version → Get later version → Compare → Report`.

## Mission Details

Your mission is to:

1. Select a flow with at least two versions.
2. Compare two versions and report changes to activities, properties, and connections.
3. Separate confirmed differences from metadata that is unavailable in the returned data.

### Preconfigured Elements

- The `wxcc` MCP server is connected in Codex.
- Use a flow in the lab tenant with two versions. If the flow created in Mission 3 has only a draft, choose a pre-existing flow with version history.

## Build

1. Search for the target flow and retrieve its ID and available version information.
2. Ask Codex to retrieve the two versions by ID. Use `latest` and a specific version identifier where supported; otherwise request the exact version labels shown for that flow.
3. Compare the returned definitions. Use this prompt:

    <span class="copy-static" data-copy-text="Compare versions &lt;older version&gt; and &lt;newer version&gt; of flow &lt;flow ID&gt;.&#10;Retrieve both versions using the wxcc MCP server. Report changed nodes, changed properties, added or removed nodes, and changed edges in a table with old value, new value, and node/activity. Also summarize the likely customer-impacting change. Cite the values from each retrieved version. If creator, timestamp, or reason is not present in the returned metadata, say it is unavailable; do not infer who changed it or why."><span class="copy" title="Click to copy!"></span></span>
    ```text
    Compare versions <older version> and <newer version> of flow <flow ID>.
    Retrieve both versions using the wxcc MCP server. Report changed nodes, changed properties, added or removed nodes, and changed edges in a table with old value, new value, and node/activity. Also summarize the likely customer-impacting change. Cite the values from each retrieved version. If creator, timestamp, or reason is not present in the returned metadata, say it is unavailable; do not infer who changed it or why.
    ```

4. Verify one reported difference by retrieving each version again or inspecting the version in Flow Designer, if available.
5. Save the comparison in your lab notes. Do not modify the flow during this audit.

## Testing

- The report identifies the flow and both versions compared.
- At least one concrete difference is supported by values from both versions, or the report clearly says no differences were found.
- Missing audit metadata is marked unavailable instead of guessed.

**<details><summary>Good to Know <span style="color: orange;">[Optional]</span></summary>**

- Version comparison in this exercise is performed by retrieving version payloads and comparing them; it does not assume a dedicated version-diff tool exists.
- Flow JSON may contain internal details. Focus the report on flow behavior and meaningful configuration changes.
- Treat this as an audit aid. Confirm important production changes with your organization's authoritative audit records.
</details>

<p style="text-align:center"><strong>Congratulations, you have completed the flow version audit! 🎉</strong></p>
