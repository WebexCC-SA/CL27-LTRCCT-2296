---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

 This mission requires configuration created in the following missions:

1. **<span style="color: green;">NO DEPENDENCY</span>**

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
          "language": "english"
        },
        "18005550102": {
          "queue": "TechnicalSupport",
          "language": "spanish"
        }
      },
      "entitlementsByAccount": {
        "__ATTENDEE_DNIS__": {
	       "accountId": "ACCT-1001",
         "vip": true,
         "supportTier": "Premium",
         "priority": 2,
         "preferredQueue": "__ATTENDEE_QUEUE__"
        },
        "+14694091111": {
	       "accountId": "ACCT-1002",
         "vip": false,
         "supportTier": "Standard",
         "priority": 9,
         "preferredQueue": "GeneralSupport"
        }
      }
    }
    ```
    ![Profiles](../graphics/APIDataSet/API_Dataset_shared-1.gif)

2. In Control Hub, open **Data Sets** under the flow tools and choose **Create/Upload Data Set**.
3. Set the name to **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**, add a description, select your JSON file, and upload it.
4. Wait for validation and malware scanning to finish. If upload fails, verify the JSON syntax, file type, and size.
5. In the Data Set test tool, confirm these paths return values:

    - `$.routingByDnis.__ATTENDEE_DNIS__.queue`<span class="copy-static" data-copy-text="$.routingByDnis.__ATTENDEE_DNIS__.queue"><span class="copy" title="Click to copy!"></span></span> returns `__ATTENDEE_QUEUE__`.
    - `$.entitlementsByAccount.__ATTENDEE_DNIS__.supportTier`<span class="copy-static" data-copy-text="$.entitlementsByAccount.__ATTENDEE_DNIS__.supportTier"><span class="copy" title="Click to copy!"></span></span> returns `Premium`.

    ![Profiles](../graphics/APIDataSet/API_Dataset_shared-2.gif)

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

**<details markdown="1"><summary>Option A: DNIS Routing Lookup</summary>**

Use the incoming contact's DNIS to look up the destination queue and language. This configuration uses the built-in `NewContact.DNIS` value directly, so no separate DNIS variable is needed.

### Configure the Flow

1. Create a new flow by navigating to **Flows**, opening **Manage Flows**, and selecting **Create Flows**.
2. Make sure **Flow** is selected. Choose **Start from scratch**, then click **Next**.
3. Name the flow **<span class="attendee-id-container">DataSet_DNIS_<span class="attendee-id-placeholder" data-prefix="DataSet_DNIS_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. Select **Voice** as the channel type and click **Create Flow**.

    The flow canvas opens with the initial **Start Flow** node.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-1.gif)


4. In flow properties toggle **Enable Decryption**, set **I agree** checkbox and click on **Save**.

5. Add these flow variables:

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

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-2.gif)

6. Add a **Data Store Lookup** node.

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
    > Optionally, you can test out the expression against the selected data set by clicking on  **Preview data item** and pasting your DNIS number `__ATTENDEE_DNIS__`<span class="copy-static" data-copy-text="__ATTENDEE_DNIS__"><span class="copy" title="Click to copy!"></span></span> into **NewContact.DNIS**.
    >
    > We will connect the lookup outputs in the following steps.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-3.gif)

7. Add a **Play Message** node for the lookup's **default** output.

    > Connect the **default** output of **Lookup_DNIS** to this node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **Your call will be routed to {{RouteQueue}}. The language is {{RouteLanguage}}.**<span class="copy-static" data-copy-text="Your call will be routed to {{RouteQueue}}. The language is {{RouteLanguage}}."><span class="copy" title="Click to copy!"></span></span>
    >
    > Insert **RouteQueue** and **RouteLanguage** using the variable picker where available.
    >
    > Connect this **Play Message** node to **Queue Contact**.

8. Add a **Queue Contact** node.

    > Channel type: **Voice**
    >
    > Destination: select **Variable Queue**.
    >
    > Destination Variable: **RouteQueue**<span class="copy-static" data-copy-text="RouteQueue"><span class="copy" title="Click to copy!"></span></span>
    >
    > Fallback Queue: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Queue">Your_Attendee_ID</span>_Queue<span class="copy" title="Click to copy!"></span></span>**
    >
    ![Profiles](../graphics/APIDataSet/API_Dataset_A-4.gif)

9. Add the **WaitTreatment** subflow and a **Play Message** node for the wait announcement.

    > Connect **Queue Contact** to **WaitTreatment**.
    >
    > Connect **WaitTreatment**'s default output to the **Play Message** node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **We apologize, but all our agents are currently busy. Your waiting time may be longer than expected.**<span class="copy-static" data-copy-text="We apologize, but all our agents are currently busy. Your waiting time may be longer than expected."><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect the wait announcement back to **WaitTreatment** to repeat the waiting cycle.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-5.gif)

10. Add a **Play Message** node and a **Disconnect Contact** node for calls where no matching DNIS record is found.

    > Connect the **Data not found** output of **Lookup_DNIS** to this **Play Message** node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **Data has not been found. Good bye.**<span class="copy-static" data-copy-text="Data has not been found. Good bye."><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect this node to **Disconnect Contact**.


11. Validate and publish the flow:

    > Enable the **Validation** toggle in the bottom right corner of the flow designer to check for errors and recommendations.
    >
    > If there are no **Flow Errors**, click **Publish Flow**. Keep the **Latest** version label selected and publish.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-6.gif)

12. Map the flow to your inbound entry point:

    > In Control Hub, open **Contact Center > Entry Points** and select your inbound channel: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Channel">Your_Attendee_ID</span>_Channel<span class="copy" title="Click to copy!"></span></span>**.
    >
    > Select **DataSet_DNIS_<span class="attendee-id-container"><span class="attendee-id-placeholder" data-prefix="">Your_Attendee_ID</span></span>** as the routing flow and **Latest** as the version label, then save.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-7.gif)

### Test Option A

1. Open your Webex App and dial the Support Number provided to you, which is configured in your **<span class="attendee-id-placeholder">Your_Attendee_ID</span>_Channel** configuration.

    ![profiles](../graphics/Lab1/WxApp_Test.gif)

2. Verify if you hear a message built inside **Play Message** connected to **Lookup DNIS** node.

3. Switch to Flow Designer and click **Debug** tab at the bottom and select last interaction (the first in the list).

4. Click on **Lookup DNIS**, scroll down to the bottom and verify **Modified Variables** have been populated with the data from JSON configuration.

5. Click on **Play Message**. Verify promptsTts in **Activity Inputs**.
 
    ![Profiles](../graphics/APIDataSet/API_Dataset_A-8.gif)
</details>


**<details markdown="1"><summary>Option B: Customer Entitlements Lookup</summary>**

Use the incoming contact's DNIS to look up the account record, then use its VIP status, support tier, preferred queue, and priority to control the contact's treatment.

### Configure the Flow

1. Create a new flow by navigating to **Flows**, opening **Manage Flows**, and selecting **Create Flows**.
2. Make sure **Flow** is selected. Choose **Start from scratch**, then click **Next**.
3. Name the flow **<span class="attendee-id-container">DataSet_Entitlement_<span class="attendee-id-placeholder" data-prefix="DataSet_Entitlement_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. Select **Voice** as the channel type and click **Create Flow**.

    The flow canvas opens with the initial **Start Flow** node.

4. In flow properties toggle **Enable Decryption**, set **I agree** checkbox and click on **Save**.

    ![Profiles](../graphics/APIDataSet/API_Dataset_B-1.gif)

5. Add these flow variables:

    - AccountID variable:

      > Name: **AccountID**<span class="copy-static" data-copy-text="AccountID"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **String**
      >
      > Select **Available in Agent Desktop** and set the desktop label to **Account ID**<span class="copy-static" data-copy-text="Account ID"><span class="copy" title="Click to copy!"></span></span>.

    - VIP variable:

      > Name: **VIP**<span class="copy-static" data-copy-text="VIP"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **Boolean**
      >
      > Default Value: **False**
      >
      > Select **Available in Agent Desktop** and set the desktop label to **VIP Status**<span class="copy-static" data-copy-text="VIP Status"><span class="copy" title="Click to copy!"></span></span>.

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

    - initialPriority variable:

      > Name: **initialPriority**<span class="copy-static" data-copy-text="initialPriority"><span class="copy" title="Click to copy!"></span></span>
      >
      > Type: **Integer**
      >
      > Default Value: **0**

    ![Profiles](../graphics/APIDataSet/API_Dataset_B-2.gif)

6. Add a **Data Store Lookup** node:

    > Activity Label: **Lookup_Entitlement**<span class="copy-static" data-copy-text="Lookup_Entitlement"><span class="copy" title="Click to copy!"></span></span>
    >
    > Toggle **Enable Decryption** in **Decryption settings**
    >
    > Select the **<span class="attendee-id-container">SupportLookup_<span class="attendee-id-placeholder" data-prefix="SupportLookup_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Data Set.
    >
    > Add these lookup paths and target variables. Insert **NewContact.DNIS** using the variable picker in each path, as shown in the flow export:
    >
    >> Account ID path: `$.entitlementsByAccount.{{NewContact.DNIS}}.accountId`<span class="copy-static" data-copy-text="$.entitlementsByAccount.{{NewContact.DNIS}}.accountId"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **AccountID**
    >>
    >> Support tier path: `$.entitlementsByAccount.{{NewContact.DNIS}}.supportTier`<span class="copy-static" data-copy-text="$.entitlementsByAccount.{{NewContact.DNIS}}.supportTier"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **SupportTier**
    >>
    >> Preferred queue path: `$.entitlementsByAccount.{{NewContact.DNIS}}.preferredQueue`<span class="copy-static" data-copy-text="$.entitlementsByAccount.{{NewContact.DNIS}}.preferredQueue"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **PreferredQueue**
    >>
    >> VIP path: `$.entitlementsByAccount.{{NewContact.DNIS}}.vip`<span class="copy-static" data-copy-text="$.entitlementsByAccount.{{NewContact.DNIS}}.vip"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **VIP**
    >>
    >> Priority path: `$.entitlementsByAccount.{{NewContact.DNIS}}.priority`<span class="copy-static" data-copy-text="$.entitlementsByAccount.{{NewContact.DNIS}}.priority"><span class="copy" title="Click to copy!"></span></span>
    >>
    >> Target variable: **initialPriority**
    >
    > Connect **Start Flow** to this node.

    ![Profiles](../graphics/APIDataSet/API_Dataset_B-3.gif)

7. Add a **Case** node.

    > Configure the expression to use **VIP** as a Boolean variable.
    >
    > Change **Case 0** to **true** and **Case 1** to **false**. 
    >
    > Connect the **default** and **Data not found** of the **Lookup_Entitlement** outputs to the **Case** node


8. Add **Set Contact Priority** node:

     > Connect the **true** branch to the VIP message. Connect the **false** branch to **Set Contact Priority**.
     >
     > Contact priority settings change to **Variable Priority** 
     > 
     > Select **initialPriority** from **Contact priority variable** drop down list

    ![Profiles](../graphics/APIDataSet/API_Dataset_B-4.gif)


8. Add **Play Message** node.

    > Enable **Text-To-Speech** for each message and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-speech message: **You qualify for {{SupportTier}} support. Your preferred queue is {{PreferredQueue}}.**<span class="copy-static" data-copy-text="You qualify for {{SupportTier}} support. Your preferred queue is {{PreferredQueue}}."><span class="copy" title="Click to copy!"></span></span>

    > Connect **Set Contact Priority** to this node. 
    
9. Add one more **Play Message** and **Disconnect** nodes.

    > Enable **Text-To-Speech** for each message and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-speech message: **Your support tier is {{SupportTier}}. Your preferred queue is {{PreferredQueue}}. That means your Data Set was configured incorrectly. Please fix your flow and call again.****<span class="copy-static" data-copy-text="Your support tier is {{SupportTier}}. Your preferred queue is {{PreferredQueue}}. That means your Data Set was configured incorrectly. Please fix your flow and call again.**"><span class="copy" title="Click to copy!"></span></span>

    > Connect the **false** output of the **Case** node to this **Play Message** node.
    >
    > Connect this **Play Message** node to **Disconnect** node.
    
10. Add a **Queue Contact** node.

    > Channel type: **Voice**
    >
    > Destination: select **Variable Queue**.
    >
    > Destination Variable: **PreferredQueue**<span class="copy-static" data-copy-text="PreferredQueue"><span class="copy" title="Click to copy!"></span></span>
    >
    > Fallback Queue: **CCBU_Fallback_Queue**. That is needed to make sure the call will find an end queue in case API GET call fails.
    >
    > Connect **Play Message** that proceeds after **Set Contact Priority** node to this node. 

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-4.gif)

9. Add the **WaitTreatment** subflow and a **Play Message** node for the wait announcement.

    > Connect **Queue Contact** to **WaitTreatment**.
    >
    > Connect **WaitTreatment**'s default output to the **Play Message** node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **We apologize, but all our agents are currently busy. Your waiting time may be longer than expected.**<span class="copy-static" data-copy-text="We apologize, but all our agents are currently busy. Your waiting time may be longer than expected."><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect the wait announcement back to **WaitTreatment** to repeat the waiting cycle.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-5.gif)

10. Add a **Play Message** node and a **Disconnect Contact** node for calls where no matching DNIS record is found.

    > Connect the **Data not found** output of **Lookup_DNIS** to this **Play Message** node.
    >
    > Enable **Text-To-Speech** and select **Cisco Cloud Text-to-Speech** as the connector.
    >
    > Text-to-Speech Message: **Data has not been found. Good bye.**<span class="copy-static" data-copy-text="Data has not been found. Good bye."><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect this node to **Disconnect Contact**.

11. Validate and publish the flow:

    > Enable the **Validation** toggle in the bottom right corner of the flow designer to check for errors and recommendations.
    >
    > If there are no **Flow Errors**, click **Publish Flow**. Keep the **Latest** version label selected and publish.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-6.gif)

12. Map the flow to your inbound entry point:

    > In Control Hub, open **Contact Center > Entry Points** and select your inbound channel: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Channel">Your_Attendee_ID</span>_Channel<span class="copy" title="Click to copy!"></span></span>**.
    >
    > Select **DataSet_DNIS_<span class="attendee-id-container"><span class="attendee-id-placeholder" data-prefix="">Your_Attendee_ID</span></span>** as the routing flow and **Latest** as the version label, then save.

    ![Profiles](../graphics/APIDataSet/API_Dataset_A-7.gif)

### Test Option B

1. Place a call that enters the flow with the matching DNIS and confirm the lookup returns the expected account data. With the provided test record, verify **AccountID** is `ACCT-1001`, **VIP** is true, **SupportTier** is `Premium`, **PreferredQueue** matches the record, and the VIP branch is taken.
2. On Agent Desktop, verify the call's **Account ID** and **VIP Status** values are displayed and match the lookup results.
3. In **Flow Designer Debug**, inspect **Lookup_Entitlement** and verify its **Modified Variables** include the expected AccountID, VIP, SupportTier, PreferredQueue, and initialPriority values.
4. In Debug, inspect the **Case** activity inputs to confirm it evaluates **VIP**, and inspect the **Set Contact Priority** node activity input to confirm it uses **initialPriority**. Also verify the selected queue and the wait treatment path.

</details>

## Optional: Complete Both Options

If you want to do both use cases in one flow, complete both Option A and Option B sections, then add both sets of input/output variables and lookup sequences after **Start Flow**. You can test each with a separate flow variable or add a menu that selects which path to run. Keep the DNIS and account lookup configuration distinct so each expression uses the correct input variable and output mappings.

---

## Feature References

- [Data Sets API guide](https://developer-portal-intb.ciscospark.com/webex-contact-center/docs/api/guides/flow-data-set-store)

<p style="text-align:center"><strong>Congratulations, you have completed your selected Data Set lookup path! 🎉</strong></p>
