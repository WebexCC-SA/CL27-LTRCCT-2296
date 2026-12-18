---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

This mission requires access to a Webex Contact Center organization with permissions to manage Data Sets and create/publish flows.

---

# Mission 6A/6B: Manage and Use Data Sets 

## Story

Flows often need reference data to make a routing decision. A Data Set lets an administrator manage that data as a JSON document and lets a flow read values through the **Data Store Lookup** activity.

In this mission, you will upload one Data Set and choose between two use cases: route by DNIS or look up a customer's entitlements. Each path has its own JSONPath, variables, and flow configuration. You may complete either path or both.

## Call Flow Overview

Choose one or both paths:

1. **DNIS routing:** Look up the dialed number and return its queue and language.
2. **Customer entitlements:** Look up an account ID and return its VIP flag, support tier, and preferred queue.

## Mission Details

Your mission is to:

1. Create and upload one JSON Data Set containing data for both use cases.
2. Test the lookup expressions for the path or paths you choose.
3. Configure and run a flow lookup for either DNIS routing, customer entitlements, or both.
4. Inspect the lookup result in Flow Designer Debug.

## Shared Setup: Create the Data Set

1. Create a UTF-8 JSON file named **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span>.json<span class="copy" title="Click to copy!"></span></span>** with this content:

    ```json
    {
      "routingByDnis": {
        "__ATTENDEE_DNIS__": {
          "queue": "__ATTENDEE_QUEUE__",
          "language": "en"
        },
        "18005550102": {
          "queue": "TechnicalSupport",
          "language": "en"
        }
      },
      "entitlementsByAccount": {
        "ACCT-1001": {
          "vip": true,
          "supportTier": "Premium",
          "preferredQueue": "PrioritySupport"
        },
        "ACCT-1002": {
          "vip": false,
          "supportTier": "Standard",
          "preferredQueue": "GeneralSupport"
        }
      }
    }
    ```

2. In Control Hub, open **Data Sets** under the flow tools and choose **Create/Upload Data Set**.
3. Set the name to **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**, add a description, select your JSON file, and upload it.
4. Wait for validation and malware scanning to finish. If upload fails, verify the JSON syntax, file type, and size.
5. In the Data Set test tool, confirm these paths return values:

    - `$.routingByDnis.__ATTENDEE_DNIS__.queue`<span class="copy-static" data-copy-text="$.routingByDnis.__ATTENDEE_DNIS__.queue"><span class="copy" title="Click to copy!"></span></span> returns `__ATTENDEE_QUEUE__`.
    - `$.entitlementsByAccount.ACCT-1001.supportTier` returns `Premium`.

!!! Note
    Data Set limits and available controls may vary by tenant. Use the values and limits shown in your Control Hub environment.

**<details><summary>Good to Know <span style="color: orange;">[Optional]</span></summary>**

- The Data Set is one JSON document, but its sections can represent different lookup use cases.
- JSONPath syntax and variable insertion controls can differ by Flow Designer release. Use the expression builder/typeahead and test paths before publishing.
- Handle missing keys deliberately. For example, an unknown account should go to a safe default path rather than relying on an empty lookup result.
- Data Sets are intended for managed reference data and runtime reads; this lab does not use flow runtime writes or record-level editing.
</details>

## Choose Your Use Case

Complete **Option A**, **Option B**, or both. Each option below is independently usable. If you do both, you can add both lookup sequences to one flow or build a separate flow for each.

<details markdown="1"><summary>**Option A: DNIS Routing Lookup**</summary>

Use the incoming contact's DNIS to look up the destination queue and language. This configuration uses the built-in `NewContact.DNIS` value directly, so no separate DNIS variable is needed.

### Configure the Flow

1. Create a new flow by navigating to **Flows**, opening **Manage Flows**, and selecting **Create Flows**.
2. Make sure **Flow** is selected. Choose **Start from scratch**, then click **Next**.
3. Name the flow **<span class="attendee-id-container">DataSet_DNIS_<span class="attendee-id-placeholder" data-prefix="DataSet_DNIS_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. Select **Voice** as the channel type and click **Create Flow**.

    The flow canvas opens with the initial **Start Flow** node.

4. Add these flow variables:

    - RouteQueue variable:

      > Name: **RouteQueue**<span class="copy-static" data-copy-text="RouteQueue"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **String**
      >
      > Default Value: leave it empty

    - RouteLanguage variable:

      > Name: **RouteLanguage**<span class="copy-static" data-copy-text="RouteLanguage"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **String**
      >
      > Default Value: leave it empty

5. Add a **Data Store Lookup** node.

    > Activity Label: **Lookup_DNIS**<span class="copy-static" data-copy-text="Lookup_DNIS"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **Start Flow** to this node.
    >
    > Select the **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Data Set.
    >
    > In the lookup configuration, add these two lookup paths. Use the variable picker to insert **NewContact.DNIS** in each path, and map each result to its flow variable:
    >
    >> Queue path: `$.routingByDnis.{{NewContact.DNIS}}.queue`<span class="copy-static" data-copy-text="$.routingByDnis.{{NewContact.DNIS}}.queue"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **RouteQueue**<span class="copy-static" data-copy-text="RouteQueue"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Language path: `$.routingByDnis.{{NewContact.DNIS}}.language`<span class="copy-static" data-copy-text="$.routingByDnis.{{NewContact.DNIS}}.language"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **RouteLanguage**<span class="copy-static" data-copy-text="RouteLanguage"><span class="copy" title="Click to copy!"></span></span>
    >
    > We will connect the lookup outputs in the following steps.

6. Add a **Play Message** node for the lookup's **default** output.

    > Connect the **default** output of **Lookup_DNIS** to this node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **Your call will be routed to {{RouteQueue}}. The language is {{RouteLanguage}}.**<span class="copy-static" data-copy-text="Your call will be routed to {{RouteQueue}}. The language is {{RouteLanguage}}."><span class="copy" title="Click to copy!"></span></span>
    >
    > Insert **RouteQueue** and **RouteLanguage** using the variable picker where available.
    >
    > Connect this **Play Message** node to **Queue Contact**.

7. Add a **Queue Contact** node.

    > Destination: select **Variable Queue**.
    >
    > Destination Variable: **RouteQueue**<span class="copy-static" data-copy-text="RouteQueue"><span class="copy" title="Click to copy!"></span></span>
    >
    > Fallback Queue: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Queue">Your_Attendee_ID</span>_Queue<span class="copy" title="Click to copy!"></span></span>**
    >
    > Connect **Queue Contact**'s default output to the **WaitTreatment** subflow.

8. Add the **WaitTreatment** subflow and a **Play Message** node for the wait announcement.

    > Connect **Queue Contact** to **WaitTreatment**.
    >
    > Connect **WaitTreatment**'s default output to the **Play Message** node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **We apologize, but all our agents are currently busy. Your waiting time may be longer than expected.**<span class="copy-static" data-copy-text="We apologize, but all our agents are currently busy. Your waiting time may be longer than expected."><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect the wait announcement back to **WaitTreatment** to repeat the waiting cycle.

9. Add a **Play Message** node and a **Disconnect Contact** node for calls where no matching DNIS record is found.

    > Connect the **dataNotFound** output of **Lookup_DNIS** to this **Play Message** node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **Data has not been found. Good bye.**<span class="copy-static" data-copy-text="Data has not been found. Good bye."><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect this message to **Disconnect Contact**.
    >
    > Connect the **error** outputs from the lookup, Play Message nodes, Queue Contact, and WaitTreatment to **End Flow**.

10. Validate and publish the flow:

    > Enable the **Validation** toggle in the bottom right corner of the flow designer to check for errors and recommendations.
    >
    > If there are no **Flow Errors**, click **Publish Flow**. Keep the **Latest** version label selected and publish.

11. Map the flow to your inbound entry point:

    > In Control Hub, open **Contact Center > Entry Points** and select your inbound channel: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Channel">Your_Attendee_ID</span>_Channel<span class="copy" title="Click to copy!"></span></span>**.
    >
    > Select **DataSet_DNIS_<span class="attendee-id-container"><span class="attendee-id-placeholder" data-prefix="">Your_Attendee_ID</span></span>** as the routing flow and **Latest** as the version label, then save.

### Test Option A

1. Call using a DNIS that matches the personalized number in the Data Set. Confirm the lookup populates **RouteQueue** and **RouteLanguage**, and Queue Contact routes to the returned destination.
2. In **Debug**, inspect the lookup outputs, Queue Contact destination, and repeating wait cycle.
</details>


<details markdown="1"><summary>**Option B: Customer Entitlements Lookup**</summary>

Use this path when an account ID determines the caller's support treatment.

### Configure the Flow

1. Create a new flow by navigating to **Flows**, opening **Manage Flows**, and selecting **Create Flows**.
2. Make sure **Flow** is selected. Choose **Start from scratch**, then click **Next**.
3. Name the flow **<span class="attendee-id-container">DataSet_Entitlement_<span class="attendee-id-placeholder" data-prefix="DataSet_Entitlement_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. Select **Voice** as the channel type and click **Create Flow**.

    The flow canvas opens with the initial **Start Flow** node.

4. Add these flow variables:

    - AccountID variable:

      > Name: **AccountID**<span class="copy-static" data-copy-text="AccountID"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **String**
      >
      > Default Value: **ACCT-1001**<span class="copy-static" data-copy-text="ACCT-1001"><span class="copy" title="Click to copy!"></span></span>

    - VIP variable:

      > Name: **VIP**<span class="copy-static" data-copy-text="VIP"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **Boolean** (or the closest supported type)
      >
      > Default Value: leave it empty

    - SupportTier variable:

      > Name: **SupportTier**<span class="copy-static" data-copy-text="SupportTier"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **String**
      >
      > Default Value: leave it empty

    - PreferredQueue variable:

      > Name: **PreferredQueue**<span class="copy-static" data-copy-text="PreferredQueue"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **String**
      >
      > Default Value: leave it empty

5. Add a **Data Store Lookup** node.

    > Activity Label: **Lookup_Entitlement**<span class="copy-static" data-copy-text="Lookup_Entitlement"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **Start Flow** to this node.
    >
    > Select the **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Data Set.
    >
    > Configure the lookup path to retrieve the account record. Insert **AccountID** using the variable picker:
    >
    >> `$.entitlementsByAccount.{{AccountID}}`<span class="copy-static" data-copy-text="$.entitlementsByAccount.{{AccountID}}"><span class="copy" title="Click to copy!"></span></span>
    >
    > In the output or parsed-variable settings, add these mappings:
    >
    >> Path: `vip`<span class="copy-static" data-copy-text="vip"><span class="copy" title="Click to copy!"></span></span> -> Output Variable: **VIP**<span class="copy-static" data-copy-text="VIP"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Path: `supportTier`<span class="copy-static" data-copy-text="supportTier"><span class="copy" title="Click to copy!"></span></span> -> Output Variable: **SupportTier**<span class="copy-static" data-copy-text="SupportTier"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Path: `preferredQueue`<span class="copy-static" data-copy-text="preferredQueue"><span class="copy" title="Click to copy!"></span></span> -> Output Variable: **PreferredQueue**<span class="copy-static" data-copy-text="PreferredQueue"><span class="copy" title="Click to copy!"></span></span>
    >
    > We will connect the lookup outputs in the following steps. If your Flow Designer only returns a single JSON result, save it to a String variable and use the supported output path configuration to extract the fields.

6. Add a **Case** node.

    > Activity Label: **VIP_Case_Check**<span class="copy-static" data-copy-text="VIP_Case_Check"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect the **default** output of **Lookup_Entitlement** to this node.
    >
    > Variable: **VIP**<span class="copy-static" data-copy-text="VIP"><span class="copy" title="Click to copy!"></span></span>
    >
    > Configure a **true** branch and a default/false branch.
    >
    > We will connect both case branches in the following steps.

7. Add two **Play Message** nodes and a **Disconnect Contact** node.

    > Connect the **true** branch to the VIP message node and the default/false branch to the standard message node.
    >
    > Enable **Text-To-Speech** for each message and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > VIP message: **You qualify for {{SupportTier}} support. Your preferred queue is {{PreferredQueue}}.**<span class="copy-static" data-copy-text="You qualify for {{SupportTier}} support. Your preferred queue is {{PreferredQueue}}."><span class="copy" title="Click to copy!"></span></span>
    >
    > Standard message: **Your support tier is {{SupportTier}}. Your preferred queue is {{PreferredQueue}}.**<span class="copy-static" data-copy-text="Your support tier is {{SupportTier}}. Your preferred queue is {{PreferredQueue}}."><span class="copy" title="Click to copy!"></span></span>
    >
    > Insert **SupportTier** and **PreferredQueue** using the variable picker where available. Connect both messages to **Disconnect Contact**.
    >
    > Connect the lookup's **dataNotFound** output to a **Play Message** node that says **Account data has not been found. Good bye.**<span class="copy-static" data-copy-text="Account data has not been found. Good bye."><span class="copy" title="Click to copy!"></span></span>, then connect it to **Disconnect Contact**.
    >
    > Connect error outputs to **End Flow**.

8. Validate and publish the flow:

    > Enable the **Validation** toggle in the bottom right corner of the flow designer to check for errors and recommendations.
    >
    > If there are no **Flow Errors**, click **Publish Flow**. Keep the **Latest** version label selected and publish.

9. Map the flow to your inbound entry point:

    > In Control Hub, open **Contact Center > Entry Points** and select your inbound channel: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Channel">Your_Attendee_ID</span>_Channel<span class="copy" title="Click to copy!"></span></span>**.
    >
    > Select **DataSet_Entitlement_<span class="attendee-id-container"><span class="attendee-id-placeholder" data-prefix="">Your_Attendee_ID</span></span>** as the routing flow and **Latest** as the version label, then save.

### Test Option B

1. Run the flow with the default **AccountID** value, **ACCT-1001**. Confirm **VIP** is true, **SupportTier** is `Premium`, and the VIP branch is taken.
2. In **Debug**, inspect **Lookup_Entitlement** and verify its returned fields and variable mappings.

</details>

## Optional: Complete Both Options

If you want to do both use cases in one flow, complete both Option A and Option B sections, then add both sets of input/output variables and lookup sequences after **Start Flow**. You can test each with a separate flow variable or add a menu that selects which path to run. Keep the DNIS and account lookup configuration distinct so each expression uses the correct input variable and output mappings.

---

## Feature References

- [Data Sets API guide](https://developer-portal-intb.ciscospark.com/webex-contact-center/docs/api/guides/flow-data-set-store)

<p style="text-align:center"><strong>Congratulations, you have completed your selected Data Set lookup path! 🎉</strong></p>
