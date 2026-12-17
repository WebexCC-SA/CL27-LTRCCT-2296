---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

This mission requires access to a Webex Contact Center organization with permissions to manage Data Sets and create/publish flows.

---

# Mission 7: Manage and Use Data Sets

## Story

Contact center flows often need to look up routing or customer information, such as a DNIS-to-queue mapping, a VIP entitlement, or a regional announcement. A Data Set stores this information as a JSON document managed in Control Hub. Flow developers can use the **Data Store Lookup** activity to read values from that document during orchestration.

In this mission, you will upload a JSON Data Set, test a JSONPath expression, and use the result in a voice flow to select a regional message. The feature is intended for read-heavy lookups of managed data. It does not turn a flow into a general database query or runtime data editor.

## Call Flow Overview

1. The flow sets a sample region value (`west`) to simulate data supplied by an earlier flow step or external integration.
2. The **Data Store Lookup** activity evaluates a JSONPath against the selected Data Set using that region value.
3. The activity returns the matched message to a flow variable.
4. A **Play Message** activity plays the message, then the flow disconnects the contact.

## Mission Details

Your mission is to:

1. Create a JSON file containing regional message data.
2. Upload and test a Data Set in Control Hub.
3. Configure a flow to look up a value using a JSONPath expression and a flow variable.
4. Run the flow and confirm the lookup result in Flow Designer debug.

## Prepare a JSON Data Set

Create a UTF-8 text file named `RegionalMessages_<Your_Attendee_ID>.json` with this content:

```json
{
  "regions": {
    "west": {
      "message": "We are experiencing service delays in the West region. Thank you for your patience."
    },
    "east": {
      "message": "We are experiencing service delays in the East region. Thank you for your patience."
    }
  }
}
```

The JSON structure is yours to design. Data Sets support JSON documents; use valid JSON syntax and keep this training file within the size limit shown by your tenant. The feature overview describes a maximum of 1 MB per file and up to 1,000 files per organization; confirm the current limits in your Control Hub/API documentation.

## Upload and Test the Data Set

1. Sign in to Control Hub and open the **Data Sets** area under the flow-related tools.
2. Choose **Create/Upload Data Set**.
3. Enter a name such as **RegionalMessages_<Your_Attendee_ID>** and a description such as **Regional service message lookup for Mission 7**.
4. Select `RegionalMessages_<Your_Attendee_ID>.json` and upload it. Wait for validation and malware scanning to finish. If validation fails, check the JSON syntax, file type, and size before retrying.
5. Open the Data Set details and use its test/lookup tool to try the path below with `west` as the region value:

    ```text
    $.regions[?(@.name == "west")].message
    ```

    !!! Note
        JSONPath implementations vary in supported filter syntax. If the expression above is not accepted by your tenant, use the JSONPath editor/autosuggestions to select the equivalent path for your document structure. A simpler direct path for the sample document is `$.regions.west.message`.

6. Confirm the test returns the West region message. Test `$.regions.east.message` as well to confirm that the East value is present.

## Building Flow

1. In Flow Designer, create a new voice flow named **DataSetLookup_<Your_Attendee_ID>** or open a dedicated lab flow.
2. Add a string flow variable named **Region** and set its default value to `west`. In a production flow, this value could come from an HTTP response, CRM integration, or another flow input.
3. Add a string flow variable named **RegionMessage** to receive the lookup result.
4. Add a **Data Store Lookup** activity after **Start Flow**. Set its activity label to **LookupRegionalMessage**.
5. Select **RegionalMessages_<Your_Attendee_ID>** as the Data Set.
6. Configure the lookup expression to use the flow variable for the region. Use the activity's JSONPath typeahead/autosuggestions where available, and construct the path equivalent to:

    ```text
    $.regions.{{Region}}.message
    ```

    Select the `Region` flow variable in the expression builder rather than typing the braces literally if the designer provides variable insertion controls. The intended result for `Region = west` is `$.regions.west.message`.

7. Configure the activity output/parsed value to populate **RegionMessage**. If the activity exposes status and error description outputs, review them while testing so you can distinguish a successful match from a missing path or lookup error.
8. Add a **Play Message** activity after the lookup. Enable text-to-speech and set the message to the `RegionMessage` flow variable using the designer's variable picker.
9. Connect the Play Message activity to **Disconnect Contact**. Validate the flow and resolve any configuration errors.
10. Publish the flow with the appropriate version label and associate it with a test voice entry point you are authorized to use.

!!! Note
    The exact labels and configuration panels can vary by Control Hub/Flow Designer release. Follow the Data Store Lookup activity's field descriptions in your tenant. The key setup is selecting a Data Set, providing a JSONPath that can include a flow variable, and mapping the result to a flow variable.

## Testing

1. Call the test entry point. With `Region` set to `west`, confirm that the West message is played.
2. Open the latest interaction in Flow Designer **Debug**.
3. Select **LookupRegionalMessage** and inspect its inputs, output/result, status, and error description (where available). Confirm the lookup resolved the West message and populated **RegionMessage**.
4. Change the flow's test/default `Region` value to `east`, publish a new version if required, and run another call. Confirm the East message is returned.
5. As an optional negative test, use a region key that is not present (for example `north`). Observe the activity status/output and decide how the flow should handle missing lookup data, such as playing a fallback message or routing to a safe destination.

## Good to Know

- Data Sets are JSON documents with an open structure; the document schema is defined by the administrator and the JSONPath used by the flow.
- Administrators can manage whole files, including uploading and replacing them. Replacement is an atomic full-document operation; this lab does not edit individual records.
- Upload and replacement operations are validated and malware scanned.
- Flow lookups are reads. Runtime writes from flows, CSV/JSONL support, and record-level editing are outside the scope of this feature described by WXCC-2096.
- Use Data Store Lookup for straightforward structured lookups. Complex rule evaluation may need a different design.

## Clean Up

When you finish, unmap or remove the test flow if it is no longer needed. Delete the lab Data Set from Control Hub if your environment permits it.

---

## Feature References

- [WXCC-2096: Next-Gen Flow Storage for Data Lookups (Jira)](https://jira-eng-sjc12.cisco.com/jira/browse/WXCC-2096)
- [WXCC-2096 feature architecture and quality strategy (Confluence)](https://confluence-eng-gpk2.cisco.com/conf/spaces/CJPCloud/pages/881597042/Feature+Architecture+Quality+Strategy+WXCC-2096+-+Next-Gen+Flow+Storage+for+Data+Lookups)
- [Manage and use Data Sets feature guide](https://help.webex.com/)

<p style="text-align:center"><strong>Congratulations, you have successfully created a Data Set and used it to look up a value in a flow! 🎉</strong></p>
