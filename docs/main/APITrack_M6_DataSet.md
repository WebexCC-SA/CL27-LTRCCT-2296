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

## Choose Your Use Case

Complete **Option A**, **Option B**, or both. Each option below is independently usable. If you do both, you can add both lookup sequences to one flow or build a separate flow for each.

<details markdown="1"><summary>**Option A: DNIS Routing Lookup**</summary>

Use the incoming contact's DNIS to look up the destination queue and language. This flow uses the built-in `NewContact.DNIS` value directly; do not create a separate DNIS variable.

### Configure the Flow

1. Create a voice flow named **<span class="attendee-id-container">DataSet_DNIS_<span class="attendee-id-placeholder" data-prefix="DataSet_DNIS_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**.
2. Add two **String** flow variables. Leave both default values empty:

    - `RouteQueue`<span class="copy-static" data-copy-text="RouteQueue"><span class="copy" title="Click to copy!"></span></span>
    - `RouteLanguage`<span class="copy-static" data-copy-text="RouteLanguage"><span class="copy" title="Click to copy!"></span></span>

3. Add a **Data Store Lookup** after **NewContact** and name it `Lookup_DNIS`<span class="copy-static" data-copy-text="Lookup_DNIS"><span class="copy" title="Click to copy!"></span></span>. Select your **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Data Set.
4. Configure two lookups in this activity. For each path, insert the built-in **NewContact.DNIS** variable with the variable picker, then map the result to the indicated flow variable:

    - Queue path: `$.routingByDnis.{{NewContact.DNIS}}.queue`<span class="copy-static" data-copy-text="$.routingByDnis.{{NewContact.DNIS}}.queue"><span class="copy" title="Click to copy!"></span></span> -> **RouteQueue**
    - Language path: `$.routingByDnis.{{NewContact.DNIS}}.language`<span class="copy-static" data-copy-text="$.routingByDnis.{{NewContact.DNIS}}.language"><span class="copy" title="Click to copy!"></span></span> -> **RouteLanguage**

5. Connect the lookup's **default** output to a **Play Message** activity. Set its text-to-speech message to `Your call will be routed to {{RouteQueue}}. The language is {{RouteLanguage}}.`<span class="copy-static" data-copy-text="Your call will be routed to {{RouteQueue}}. The language is {{RouteLanguage}}."><span class="copy" title="Click to copy!"></span></span>. Insert `RouteQueue` and `RouteLanguage` with the variable picker where supported. Connect this message to **Queue Contact**.
6. Configure **Queue Contact** to use **Variable Queue** as the destination and select **RouteQueue** as the destination variable. Set the fallback queue to **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Queue">Your_Attendee_ID</span>_Queue<span class="copy" title="Click to copy!"></span></span>**. Connect its default output to the **WaitTreatment** subflow.
7. Connect **WaitTreatment**'s default output to a **Play Message** activity with the waiting announcement `We apologize, but all our agents are currently busy. Your waiting time may be longer than expected.`<span class="copy-static" data-copy-text="We apologize, but all our agents are currently busy. Your waiting time may be longer than expected."><span class="copy" title="Click to copy!"></span></span>. Connect the announcement back to **WaitTreatment** to repeat the waiting cycle.
8. Add a **Play Message** activity for the lookup's **dataNotFound** output, with `Data has not been found. Good bye.`<span class="copy-static" data-copy-text="Data has not been found. Good bye."><span class="copy" title="Click to copy!"></span></span>, then connect it to **Disconnect Contact**.
9. Connect the **error** outputs from the lookup, messages, Queue Contact, and WaitTreatment to **End Flow**. Validate and publish the flow, then associate it with a test entry point if available.

### Test Option A

1. Test with an incoming call whose DNIS matches your personalized number in the Data Set. Confirm the lookup fills **RouteQueue** and **RouteLanguage**, and the flow queues to the returned destination.
2. Test with a DNIS that is absent from the Data Set. Confirm the flow plays the not-found message and disconnects.
3. In **Debug**, inspect the lookup outputs, Queue Contact destination, and waiting loop.
</details>


<details markdown="1"><summary>**Option B: Customer Entitlements Lookup**</summary>

Use this path when an account ID determines the caller's support treatment.

### Configure the Flow

1. Create a voice flow named **<span class="attendee-id-container">DataSet_Entitlement_<span class="attendee-id-placeholder" data-prefix="DataSet_Entitlement_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**.
2. Add flow variables:

    - **AccountID** — String; default value `ACCT-1001`.
    - **VIP** — Boolean (or the closest supported type); leave the default empty.
    - **SupportTier** — String; leave the default empty.
    - **PreferredQueue** — String; leave the default empty.

3. Add a **Data Store Lookup** activity after **Start Flow** and label it **Lookup_Entitlement**.
4. Select your **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Data Set.
5. Configure the lookup to use the account ID variable. Use the expression/path builder to retrieve the record at `$.entitlementsByAccount.{{AccountID}}`.
6. Map the returned fields into flow variables using the activity's output/parsed-variable settings:

    - `vip` → **VIP**
    - `supportTier` → **SupportTier**
    - `preferredQueue` → **PreferredQueue**

    If your tenant's activity returns a single JSON result rather than supporting multiple parsed paths, store the result in a string variable and extract the fields using the supported output path configuration.

7. Add a **Case** activity on **VIP**. Configure a **true** branch and a default/false branch.
8. On the true branch, add **Play Message** with a VIP message that includes **SupportTier** and **PreferredQueue**. On the false branch, play a standard support message that includes the same values.
9. Connect both message paths to **Disconnect Contact**. Validate and publish the flow, then associate it with a test entry point if available.

### Test Option B

1. Run the flow with **AccountID** set to `ACCT-1001`. Confirm **VIP** is true, **SupportTier** is `Premium`, and the VIP branch is taken.
2. Change **AccountID** to `ACCT-1002`. Confirm **VIP** is false, **SupportTier** is `Standard`, and the standard branch is taken.
3. In **Debug**, inspect **Lookup_Entitlement** and verify the returned data and variable mappings.

</details>

## Optional: Complete Both Options

If you want to do both use cases in one flow, complete both Option A and Option B sections, then add both sets of input/output variables and lookup sequences after **Start Flow**. You can test each with a separate flow variable or add a menu that selects which path to run. Keep the DNIS and account lookup configuration distinct so each expression uses the correct input variable and output mappings.

## Good to Know

- The Data Set is one JSON document, but its sections can represent different lookup use cases.
- JSONPath syntax and variable insertion controls can differ by Flow Designer release. Use the expression builder/typeahead and test paths before publishing.
- Handle missing keys deliberately. For example, an unknown account should go to a safe default path rather than relying on an empty lookup result.
- Data Sets are intended for managed reference data and runtime reads; this lab does not use flow runtime writes or record-level editing.

---

## Feature References

- [Data Sets API guide](https://developer-portal-intb.ciscospark.com/webex-contact-center/docs/api/guides/flow-data-set-store)

<p style="text-align:center"><strong>Congratulations, you have completed your selected Data Set lookup path! 🎉</strong></p>
