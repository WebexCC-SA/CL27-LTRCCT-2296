---
#icon: material/folder-open-outline
icon: material/medal
---

🚨 **<span style="color: red;">Important Lab Dependency</span>**

This mission requires:

1. A Webex Contact Center organization with permission to create subscriptions.
2. An administrator access token with the `cjp_config` scope (the feature guide may label this scope differently in some environments; use the scope required by the API in your tenant).
3. A voice entry point and phone number that you can call to run the test flow.

---

# Mission 8: Capture Flow Error Events with the Subscriptions API

## Story

Flow errors can happen in individual activities while a contact is being handled. A subscription lets an external system receive a webhook notification when a flow activity fails, so an administrator can correlate the event with the flow interaction and investigate the issue.

In this mission, you will create a webhook receiver with [usewebhook.com](https://usewebhook.com/), discover the Flow Error event type, register a subscription, and trigger errors in a test flow. You will then inspect the webhook events and compare them with Flow Designer debug data.

## Call Flow Overview

1. A caller enters the test flow.
2. An invalid menu selection produces a menu error. The flow continues through retry logic and reaches a queue information activity that is configured to fail due to missing queue data.
3. The activity failures generate Flow Error events for the subscribed organization.
4. The Subscriptions service sends each event to the configured webhook URL. Use Flow Designer debug to relate each event to the failing activity.

## Mission Details

Your mission is to:

1. Prepare a webhook receiver and an administrator token with the required scope.
2. Discover the Flow Error event type and its resource version through the Subscriptions API.
3. Register a subscription for your organization and the webhook receiver.
4. Simulate flow activity errors and verify the resulting webhook notifications.

## Prepare the Webhook Receiver

1. Open [usewebhook.com](https://usewebhook.com/) and create a temporary webhook endpoint. Keep the page open so you can inspect incoming requests.
2. Copy the unique **POST** URL provided by the service. This is the subscription's `destinationURL`.
3. Treat this URL as a secret while the lab is running. Anyone who has it may be able to view requests sent to it. Do not reuse it for production data.

!!! Note
    The feature demo transcript uses a mock endpoint. In this lab, usewebhook.com serves the same purpose: it receives and displays the POST requests delivered by the subscription.

## Discover the Event Type

1. Open the [Webex Contact Center developer portal Webhooks API guide](https://developer-portal-intb.ciscospark.com/webex-contact-center/docs/api/guides/webhooks-cc#flows) and locate the Subscriptions API operations.
2. Use the **List event types** operation. Authenticate with your administrator bearer token when prompted.
3. Find the Flow Error event in the response. Record its event type name and the `resourceVersion` returned in the event metadata. The transcript identifies the event as `flow:error`; use the exact event type and resource version returned by your tenant's API rather than copying a version from a different environment.
4. Record your Contact Center organization ID. Use the organization for which you want to receive flow error notifications.

!!! Warning
    Do not paste an access token into a shared document, screenshot, or webhook request body. Use the API portal's authorization controls or another approved API client, and keep the token out of saved lab notes.

## Register the Subscription

1. In the developer portal, open the **Create/Register subscription** operation and select **Try it out**.
2. Authorize the request with the administrator bearer token that has the required `cjp_config` scope.
3. Provide a request body like the following. Replace every placeholder with the values for your tenant and receiver, and match the schema shown by the portal if field casing differs:

    ```json
    {
      "name": "FlowError_<Your_Attendee_ID>",
      "description": "Cisco Live lab subscription for flow error events",
      "eventTypes": [
        {
          "name": "flow:error",
          "resourceVersion": "<RESOURCE_VERSION_FROM_LIST_EVENT_TYPES>"
        }
      ],
      "destinationURL": "<YOUR_USEWEBHOOK_POST_URL>",
      "orgId": "<YOUR_CONTACT_CENTER_ORG_ID>"
    }
    ```

4. Submit the request. Confirm that the API returns a successful response and note the subscription ID and status. If the operation reports that a subscription with the same name already exists, use a unique attendee suffix or remove the old lab subscription before retrying.
5. Keep the webhook receiver page open. No event should appear until a subscribed flow error occurs.

!!! Note
    The required event type, resource version, and request property names are defined by the API response and operation schema. Use the values displayed by the developer portal for your environment.

## Prepare a Flow That Produces Errors

Use a dedicated lab flow and entry point. Do not deliberately introduce errors into a production flow.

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

## Feature References

- [WXCC-8028: Flow Designer Error Webhook for Observability (Jira)](https://jira-eng-sjc12.cisco.com/jira/browse/WXCC-8028)
- [WXCC-8028 feature documentation (Confluence)](https://confluence-eng-gpk2.cisco.com/conf/spaces/CPO/pages/843521407/WXCC-8028+Flow+Designer+Error+Webhook+for+Observability)
- [Webex Contact Center Webhooks API guide](https://developer-portal-intb.ciscospark.com/webex-contact-center/docs/api/guides/webhooks-cc#flows)

<p style="text-align:center"><strong>Congratulations, you have successfully registered for Flow Error events and verified notifications from a test interaction! 🎉</strong></p>
