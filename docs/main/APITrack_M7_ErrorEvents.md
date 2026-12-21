---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

 This mission requires configuration created in the following missions:

1. **<span style="color: green;">NO DEPENDENCY</span>**

---

# Mission 8: Capture Flow Error Events with the Subscriptions API

## Story

Flow errors can happen in individual activities while a contact is being handled. A subscription lets an external system receive a webhook notification when a flow activity fails, so an administrator can correlate the event with the flow interaction and investigate the issue.

In this mission, you will create a webhook receiver with [UseWebhook.com](https://usewebhook.com/), discover the Flow Error event type, register a subscription, and trigger errors in a test flow. You will then inspect the webhook events and compare them with Flow Designer debug data.

## Call Flow Overview

1. A caller enters the test flow.
2. An invalid menu selection produces a menu error. The flow continues through retry logic and reaches a queue information activity that is configured to fail due to missing queue data.
3. The activity failures generate Flow Error events for the subscribed organization.
4. The Subscriptions service sends each event to the configured webhook URL. Use Flow Designer debug to relate each event to the failing activity.

## Mission Details

Your mission is to:

1. Prepare a webhook receiver.

2. Discover the Flow Error event type and its resource version through the Subscriptions API.
3. Register a subscription for your organization and the webhook receiver.
4. Simulate flow activity errors and verify the resulting webhook notifications.

## Prepare the Webhook Receiver

1. Open [UseWebhook.com](https://usewebhook.com/) and create a temporary webhook endpoint. 
Then click on **Copy URL** button next to the webhook URL at the top of the page to make a copy of URL.
**<span style="color: red;">Keep the page open so you can inspect incoming requests.</span>**

2. Copy the unique **POST** URL provided by the service. This is the subscription's `destinationURL`.
3. Treat this URL as a secret while the lab is running. Anyone who has it may be able to view requests sent to it. Do not reuse it for production data.


## Discover the Event Type

1. Open [**Developer Portal**](https://developer.webex.com/){:target="_blank"} and click on **Sign In**. 
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**. You will see another login screen where you may need to enter the email address again and the password provided to you.

2. Click on the little arrow next to **Documentation** dropdown menu, then select choose **Webex Contact Center** under **Customer Experience** section. 

    ![profiles](../graphics/Lab2/DevPortalLogin.gif)

3. On Menu panel on the left, scroll down to **API Reference** section, expand **Data** then expand **Subscriptions**. Look at the list of available API calls.

4. Click on the **List event types** operation. Then on the right-hand side **Configuration** window click on **Run**. This will list all available event types to which you can subscribe.

3. Find the Flow Error event and the Flow Resource version in the response. They should look like as follows:

    > Flow Error event
    >
    ```json
    {
        "name": "flow:error",
        "resource": "flow",
        "action": "error"
    }
    ```
    > Flow Resource version
    >
    ```json
    {
        "resource": "flow",
        "version": "1.0.0"
    }
    ```
!!! Note
    Use **Ctrl+F** to quickly navigate through API Response 

!!! Note
    Since you are logged into Developer Portal by using local administrator account, the organization id and Bearer token have been pre-populated, hence you don't need to copy them twice. 

!!! Warning
 DO NOT paste a Bearer token into a shared document, screenshot, or webhook request body. Use the API portal's authorization controls or another approved API client, and keep the token out of saved lab notes.

## Register the Subscription

1. In the developer portal, open the **Register Subscription** operation and select **Request Body (JSON)** tab in **Configuration** window.


2. Authorize the request with the administrator bearer token that has the required `cjp_config` scope.

3. Clear an existing code and provide a request body like the following. Replace `destinationURL` placeholder with the receiver URL you copied **Prepare the Webhook Receiver** section of this lab:

    ```json
    {
      "name": "FlowError___ATTENDEE_ID__",
      "description": "Cisco Live lab subscription for flow error events",
      "eventTypes": [
        {
          "name": "flow:error",
          "resourceVersion": "1.0.0"
        }
      ],
      "destinationURL": "<YOUR_USEWEBHOOK_POST_URL>",
      "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98"
    }
    ```

4. Submit the request. Confirm that the API returns a successful response and note the subscription ID and status. If the operation reports that a subscription with the same name already exists, use a unique attendee suffix or remove the old lab subscription before retrying.
5. Keep the webhook receiver page open. No event should appear until a subscribed flow error occurs.

## Prepare a Flow That Produces Errors

1. Download the [FlowError___ATTENDEE_ID__](URL){:target="\_blank"}.

2. In Control Hub navigate to **Flows**, click on **Manage Flows**, and select **Import Flows**.
2. **Choose a File** you downloaded in step 1 and click **Import**.
-------
-------
3. Name the flow **<span class="attendee-id-container">DataSet_DNIS_<span class="attendee-id-placeholder" data-prefix="DataSet_DNIS_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. Select **Voice** as the channel type and click **Create Flow**.

    The flow canvas opens with the initial **Start Flow** node.



1. In Flow Designer, create or open a voice flow that you can safely test. Add a **Play Message** activity, then a **Menu** activity that accepts only the digit `0`.
2. Configure the menu's no-match/retry path so the caller can continue after an invalid choice. The test should include one invalid digit (for example, `8`) before the valid digit `0`.
3. After the menu path, add a **Get Queue Info** activity with a queue reference or required queue data intentionally absent or invalid for this isolated test. Connect the error path through the retry logic so the activity is attempted multiple times, then connect the final path to **Disconnect Contact**.
4. Validate and publish the flow, then associate it with a test voice entry point that you are authorized to call.

!!! Note
    The transcript's example produces one menu error and repeated Get Queue Info failures before disconnecting. The exact number of notifications can vary with your retry settings and flow behavior. The goal is to create and identify activity failures, not to depend on a fixed event count.

## Simulate and Inspect the Events

1. Call the test entry point from Webex App or another phone.
2. Listen to the prompt, press an invalid digit such as `8`, then follow the retry prompt and press `0` to continue through the flow.
3. Wait for the contact to finish. In Flow Designer, open **Debug** and select the latest interaction.
4. Inspect the Menu activity and the Get Queue Info activity. Confirm which activities show errors, read their error details, and note the interaction ID and flow/version information displayed for the interaction.
5. Return to usewebhook.com and inspect the received POST requests. Open a request body and locate the event data. Depending on the schema version, the payload includes details such as interaction ID, flow ID, version ID, start/end timestamps, activity name, status, status description, and a debug URL.
6. Compare the event's interaction, flow, and activity details with the Debug view. Confirm that the event identifies the failing activity and that its status description helps explain the failure.
7. Review the other requests and correlate them to the failures observed in Debug. A retrying activity may create more than one event.

## Clean Up

When you finish, delete the lab subscription using the Subscriptions API's delete operation if your lab environment permits it. The usewebhook.com URL is temporary; close the receiver when you no longer need to inspect events. Remove or disable the intentionally failing test flow when it is no longer needed.

---

<p style="text-align:center"><strong>Congratulations, you have successfully registered for Flow Error events and verified notifications from a test interaction! 🎉</strong></p>
