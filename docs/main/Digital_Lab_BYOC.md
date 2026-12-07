---
#icon: material/folder-open-outline
icon: material/medal
---

## Story
If the customer wants to use a custom channel, which is not supported by Webex Contact Center natively, they can integrate it with Webex CC using Bring Your Own Channel (BYOC) capability. Such integration significantly expands the number of options available for end customers to contact companies, partners or service providers via Webex Contact Center through a variety of different digital channels, including social media and custom channels. This makes the entire communication much easier and convenient for the end customers regardless of what type of communication they prefer.

### Call Flow Overview
1. Contact center administrator establishes integration with the external custom channel and subscribes it to receive messages and events from Webex CC.
2. A new request is initiated by the end customer and triggers custom messaging flow.
3. The flow interacts with the customer to gather the details necessary to process the request.
4. The flow extracts the data from customer responses, prepares necessary info for the agent, and routes the request to the queue for further assistance.

### Mission Details

Your mission is to:

1. Get webhook URL of the external message recipient and subscribe it to the messages and events from Webex CC. </br>
2. Build a custom messaging flow in the unified flow designer. </br>
3. Set up chat request routing depending on the topic. </br>
4. Test message exchange between the customer and the agent. </br>

### Build

1. Open your web browser or a new tab in an existing web browser window and navigate to **[UseWebhook site](https://usewebhook.com/){:target="_blank"}**. Then click on the **Copy URL** button next to the webhook URL at the top of the page to make a copy of the URL.
**<span style="color: red;">Please keep this browser tab open to avoid changing your unique webhook URL.</span>**

    ![BYOC Channel - Get Webhook URL](../graphics/Digital_Track/BYOC_Channel_Get_Webhook_URL.gif)

2. Log in to [Webex Contact Center Developer Portal](https://developer.webex.com/webex-contact-center/docs/webex-contact-center){:target="_blank"} by using your admin account.
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**. If you did not sign in to the Collaboration Control Hub or the other resource under the same admin account in the same web browser session yet, you will see another login screen with the Webex logo on it where you may need to enter your admin's email address and the password again.

    ![BYOC Channel - Login to Webex Developer Portal](../graphics/Common/Common_Login_Webex_Developer_Portal.gif)

  <!--
    3. Let's subscribe your webhook URL to receive Webex Contact Center **events** via the Subscriptions API. Go to the [Register Subscription](https://developer.webex.com/webex-contact-center/docs/api/v1/subscriptions/register-subscription){:target="_blank"} section of **Webex Contact Center Developer Portal** and switch to **Request Body (JSON)** tab in the window on the right-hand side. Then copy the JSON body listed below, modify necessary JSON parameters as stated below, paste it to the **Request Body (JSON)** window, scroll down and press the **Run** button: 

    !!! Note
        Please replace the following parameters in JSON body below before executing API request:

        - **<Your Attendee ID\>** - **<span class="attendee-id-placeholder">Your_Attendee_ID</span>**, hence the full **name** value should be **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="-Event-Sub">Your_Attendee_ID</span>-Event-Sub<span class="copy" title="Click to copy!"></span></span>** and full **secret** value should be **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="-secret-string-to-sign-event-payloads">Your_Attendee_ID</span>-secret-string-to-sign-event-payloads<span class="copy" title="Click to copy!"></span></span>**
        - **<Webhook URL from step 1\>** - paste your webhook URL

    ``` JSON
    {
        "name": "<Your Attendee ID>-Event-Sub",
        "eventTypes": [
            "task:new",
            "task:failed",
		    "task:connected",
		    "task:ended"
        ],
        "destinationUrl": "<Webhook URL from step 1>",
        "secret": "<Your Attendee ID>-secret-string-to-sign-event-payloads",
        "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
        "resourceVersion": "task:1.0.0"
    }
    ```
    
    > **<details><summary>Example of **Event Subscription** request</summary>**
    >
    > Here is the example of an **Event Subscription** request JSON body for attendee ID **113** and webhook URL **https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83**:
    >
      ``` JSON
      {
          "name": "113-Event-Sub",
          "eventTypes": [
              "task:new",
              "task:failed",
              "task:connected",
              "task:ended"
          ],
          "destinationUrl": "https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83",
          "secret": "113-secret-string-to-sign-event-payloads",
          "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
          "resourceVersion": "task:1.0.0"
      }
      ```
    >
    > </details>

    ![BYOC Channel - Register Events Webhook](../graphics/Digital_Track/BYOC_Channel_Register_Events_Webhook.gif)

    Make sure your **event subscription** has been successfully registered, and you received **Response code - 201**.
    
    > **<details><summary>Example of **Event Subscription** response</summary>**
    > Here is the example of a successful **Event Subscription** response for the attendee ID **113** and webhook URL **https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83**:
    >
      ``` JSON
      {
          "meta": {
              "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
              "subscriptionLimit": 20,
              "subscriptionCount": 9
          },
          "data": {
              "id": "1fdb5a65-954f-4b95-9334-fd29eda1307e",
              "name": "113-Event-Sub",
              "eventTypes": [
                  "task:failed",
                  "task:connected",
                  "task:ended",
                  "task:new"
              ],
              "destinationUrl": "https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83",
              "createdTime": 1796309945206,
              "createdBy": "wxcclabs+admin_ID113@gmail.com",
              "status": "active",
              "lastUpdatedTime": 1796309945206,
              "lastUpdatedBy": "wxcclabs+admin_ID113@gmail.com",
              "resourceVersion": "task:1.0.0"
          }
      }
      ```
    >
    > </details>
  -->

3. Let's subscribe your webhook URL to receive Webex Contact Center **messages** via the Subscriptions API. Go to the [Register Subscription](https://developer.webex.com/webex-contact-center/docs/api/v1/subscriptions/register-subscription){:target="_blank"} section of **Webex Contact Center Developer Portal** and switch to **Request Body (JSON)** tab in the window on the right-hand side. Copy the JSON body listed below, modify necessary JSON parameters as stated below, then paste it to the same **Request Body (JSON)** window, scroll down and press the **Run** button: 

    !!! Note
        Please replace the following parameters in JSON body below before executing API request:

        - **<Your Attendee ID\>** - **<span class="attendee-id-placeholder">Your_Attendee_ID</span>**, hence the full **name** value should be **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="-Message-Sub">Your_Attendee_ID</span>-Message-Sub<span class="copy" title="Click to copy!"></span></span>** and full **secret** value should be **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="-secret-string-to-sign-event-payloads">Your_Attendee_ID</span>-secret-string-to-sign-event-payloads<span class="copy" title="Click to copy!"></span></span>**
        - **<Webhook URL from step 1\>** - paste your webhook URL

    ``` JSON
    {
        "name": "<Your Attendee ID>-Message-Sub",
        "eventTypes": [
            "task-message:appended",
            "task-message:append-failed"
        ],
        "destinationUrl": "<Webhook URL from step 1>",
        "secret": "<Your Attendee ID>-secret-string-to-sign-event-payloads",
        "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
        "resourceVersion": "task:1.0.0"
    }
    ```

    > **<details><summary>Example of **Message Subscription** request</summary>**
    >
    > Here is the example of a **Message Subscription** request JSON body for attendee ID **113** and webhook URL **https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83**:
    >
      ``` JSON
      {
          "name": "113-Message-Sub",
          "eventTypes": [
              "task-message:appended",
              "task-message:append-failed"
          ],
          "destinationUrl": "https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83",
          "secret": "113-secret-string-to-sign-event-payloads",
          "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
          "resourceVersion": "task-message:1.0.0"
      }
      ```
    >
    > </details>

    ![BYOC Channel - Register Messages Webhook](../graphics/Digital_Track/BYOC_Channel_Register_Messages_Webhook.gif)

    Make sure your **message subscription** has been successfully registered, and you received **Response code - 201**.
    
    > **<details><summary>Example of **Message Subscription** response</summary>**
    >
    > Here is the example of a successful **Message Subscription** response for the attendee ID **113** and webhook URL **https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83**:
    >
      ``` JSON
      {
          "meta": {
              "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
              "subscriptionLimit": 20,
              "subscriptionCount": 10
          },
          "data": {
              "id": "653bef2a-ec3b-4951-ab2a-819b59882604",
              "name": "113-Message-Sub",
              "eventTypes": [
                  "task-message:appended",
                  "task-message:append-failed"
              ],
              "destinationUrl": "https://usewebhook.com/02a44ea01e08dea4789fd6a8541bff83",
              "createdTime": 1796311178952,
              "createdBy": "wxcclabs+admin_ID113@gmail.com",
              "status": "active",
              "lastUpdatedTime": 1796311178952,
              "lastUpdatedBy": "wxcclabs+admin_ID113@gmail.com",
              "resourceVersion": "task-message:1.0.0"
          }
      }
      ```
    >
    > </details>

4. Open a new tab in your web browser and log in to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"} by using your admin account. 
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**. If you are not signed in to the **Collaboration Control Hub**, **Webex Developer Portal** or **Webex CC Agent Desktop** under the same admin account in the same web browser session, you will see another login screen with the Webex logo on it where you may need to enter your admin's email address and the password again.

    ![BYOC Channel - Login to Collaboration Control Hub](../graphics/Common/Common_CH_Login.gif)

    !!! Note
        Remember to take up the offer from Chrome to save your password.

5. Click on the **Contact Center** item under the **SERVICES** section on the left pane. Then go to **Assets** under **DIGITAL SETTINGS** section on the left. Click on **Custom messaging** tab at the top, search for your asset **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_BYOC_Asset">Your_Attendee_ID</span>_BYOC_Asset<span class="copy" title="Click to copy!"></span></span>** and click on it to go to the asset settings.

6. Set the following parameters in the **Webhook** section of asset settings and save changes:

    > - Messaging webhook URL: **<Webhook URL from step 1\>**
    
    ![BYOC Channel - Modify Custom Messaging Asset](../graphics/Digital_Track/BYOC_Channel_Modify_Custom_Messaging_Asset.gif)

7. Navigate to **Flows** under **Customer Experience** section on the left, click on **Manage Flows** dropdown list on the top right and select **Create Flows**.

    ![Create Chat Flow in Collaboration Control Hub](../graphics/Common/Common_CH_Create_Flow.gif)

8. New **Flow creation** tab will be opened. Select **Flow** and **Start from scratch** in that tab and press **Next**.

9. On the **Flow configuration** tab name your flow as <span class="attendee-id-container">**BYOC_Flow_<span class="attendee-id-placeholder" data-prefix="BYOC_Flow_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Then select **Common_BYOC_Channel** as a channel type and click on **Create Flow**. The new flow, with only the **Start Flow** node on the flow canvas will be created.

    !!! Note
        - **Edit** toggle at the top center of the page should be turned on when you create a new flow. If the toggle is off, switch it to on.
        - **Autosave** toggle at the bottom right of the page should also be turned on. If it is off, turn it on.

    ![BYOC Channel - Flow Canvas](../graphics/Digital_Track/BYOC_Channel_Flow_Canvas.gif)

10. Click on any empty point at the flow canvas to see **Global flow properties** tab on the right-hand side. Then go to that pane, scroll down and turn on **Enable decryption** toggle. Set **I agree** checkbox in appeared **Important: Debug details data disclosure** window and press **Save**.

11.  Scroll down to the **Configuration - Flow Variables** and create the following variables by pressing **Create flow variable** button:

    > - Name - **order**, Variable type - **String**, Default value - **N/A**, Agent viewable - **On**, Desktop label - **Order number**

    ![BYOC Channel - Flow - Create Variables](../graphics/Digital_Track/BYOC_Channel_Flow_Create_Variables.gif)

12. Add **Send Custom Message** node from the **Activities** pane on the left to the main flow canvas and set the following node settings:

    > - Activity label: **SendHello**
    >
    > **Channel details** section:
    >
    > - Custom messaging channel: **Common_BYOC_Channel**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message text: **Hello, welcome to order tracking service. Please provide your order number.**<span class="copy-static" data-copy-text="Hello, welcome to order tracking service. Please provide your order number."><span class="copy" title="Click to copy!"></span></span>
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Start Flow** node output to this node.

    ![BYOC Channel - Flow - Send Hello](../graphics/Digital_Track/BYOC_Channel_Flow_Send_Hello.gif)

13. Add **Receive Message** node from the same **Activities** pane and set the following node settings:

    > - Activity label: **ReceiveOrder**
    >
    > **Channel details** section:
    >
    > - Channel type: **Custom Messaging**
    >
    > - Channel: **Common_BYOC_Channel**
    >
    > - Wait before timing out: **600** seconds
    >
    > - Append message to transcript: **Enabled**
    >
    > **Parse settings** section (press **+ Add new** button to add a variable):
    >
    > - Flow variable: **order**
    >
    > - JSON path expression: **$.message.text**<span class="copy-static" data-copy-text="$.message.text"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **SendHello** node output to this node.

    ![BYOC Channel - Flow - Receive Order Number](../graphics/Digital_Track/BYOC_Channel_Flow_Receive_Order_Number.gif)

14. Add one more **Send Custom Message** node to the flow and set the following node settings:

    > - Activity label: **SendSuccessResponse**
    >
    > **Channel details** section:
    >
    > - Custom messaging channel: **Common_BYOC_Channel**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message text: **Thank you for providing the information. We appreciate your patience. One of our agents will join the chat shortly to assist you.**<span class="copy-static" data-copy-text="Thank you for providing the information. We appreciate your patience. One of our agents will join the chat shortly to assist you."><span class="copy" title="Click to copy!"></span></span>
    >
    > - Append message to transcript: **Enabled**
    > 
    > Connect **ReceiveOrder** node output to this node.

    ![BYOC Channel - Flow - Send Success Response](../graphics/Digital_Track/BYOC_Channel_Flow_Send_Success_Response.gif)

15. Add one more **Send Custom Message** node to the flow and set the following node settings:

    > - Activity label: **SendErrorResponse**
    >
    > **Channel details** section:
    >
    > - Custom messaging channel: **Common_BYOC_Channel**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message text: **It looks like an issue may have occurred during the chat. One of our agents will join shortly to investigate and assist you. Thank you for your patience.**<span class="copy-static" data-copy-text="It looks like an issue may have occurred during the chat. One of our agents will join shortly to investigate and assist you. Thank you for your patience."><span class="copy" title="Click to copy!"></span></span>
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect all **Timeout** and **Undefined Error** outputs of **SendHello** and **ReceiveOrder** nodes to this node.

    ![BYOC Channel - Flow - Send Error Response](../graphics/Digital_Track/BYOC_Channel_Flow_Send_Error_Response.gif)

16. Add **Queue Contact** node to the flow and configure it in the following way:

    > - Channel type: **Custom messaging**
    >
    > - **Static queue**
    >
    > - Queue: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_BYOC_Queue">Your_Attendee_ID</span>_BYOC_Queue<span class="copy" title="Click to copy!"></span></span>** from the drop-down list
    >
    > Connect **all** outputs of **SendSuccessResponse** and **SendErrorResponse** nodes to this node.

    !!! Note
        As mentioned in **Getting Started**, all queues have been preconfigured so you don't need to change any of them at this step.

    ![BYOC Channel - Flow - Queue Contact](../graphics/Digital_Track/BYOC_Channel_Flow_Queue_Contact.gif)

17. Add **End Flow** node and connect **all** outputs of **Queue Contact** node to this node.

18. Validate and publish the flow:

    > - Enable the **Validation** toggle in the bottom right corner of the flow designer window to check for any potential flow errors and recommendations.
    >
    > - If there are no **Flow Errors** after validation is complete, click on **Publish Flow** next to it.
    >
    > - In the pop-up window, ensure that the **Latest** label is selected in the **Add Version Label(s)** list, then click **Publish Flow**.

    ![BYOC Channel - Flow - End, Validate, Publish](../graphics/Digital_Track/BYOC_Channel_Flow_End_Validate_Publish.gif)

19. Return to the **Contact Center** on Collaboration Control Hub. Go to **Entry Points**, search for your entry point **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_BYOC_Entry_Point">Your_Attendee_ID</span>_BYOC_Entry_Point<span class="copy" title="Click to copy!"></span></span>** and click on it. In **Entry Point** settings section change the following, then click **Save** button:

    > - Chat routing flow: **BYOC_Flow_<span class="attendee-id-placeholder">Your_Attendee_ID</span>**
    >
    > - Version label: **Latest**

    ![BYOC Channel - Map Flow to Entry Point](../graphics/Digital_Track/BYOC_Channel_Map_Flow_To_Entry_Point.gif)

## Testing
    
**<span style="color: red;">Note: If you have already logged in to Webex CC agent desktop, please skip steps 1–4 below. Otherwise, kindly proceed from step #1.</span>**

1. Launch agent desktop by clicking on **Desktop** cross-launch link in **Quick Links** section **Control Hub**.

    !!! Note
        Provide you admin email **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>** when signing in to the agent desktop if needed.

    ![Common - Login to Agent Desktop](../graphics/Common/Common_Login_Agent_Desktop.gif)

2. Select team **<span class="attendee-id-placeholder">Your_Attendee_ID</span>_Team**. Click **Submit**. 

3. Allow notifications and browser to access Microphone by clicking **Allow** in the relevant pop-up prompts.

4. Make your agent **Available** for all channels so you can accept digital channel requests or answer voice calls.

    !!! Note
        - Remember that your **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>** admin user has a Premium Agent license assigned, hence can play 2 roles in your lab - an admin and an agent.<br>
        - You need to log in to **Webex Contact Center Desktop** only one time during the lab. The system is configured to keep your agent session active for the entire duration of the lab.<br>
        - If you are logged out for any reason (for example, due to a network issue, manual logout, or closing the browser tab), launch **Desktop** using the cross-launch link from **Control Hub**, as described above.<br>

5. Navigate to [Create Task API](https://developer.webex.com/webex-contact-center/docs/api/v1/tasks-call-control/create-task){:target="_blank"} of **Webex Contact Center Developer Portal** and make sure you signed in with your admin account and do the following steps:

    - Go to [Credentials](https://webexcc-sa.github.io/CL27-LTRCCT-2296/Credentials/) page of the lab guide and copy **API Access Token**. 
    - Return to **Create Task API** browser tab, then go to the **Configuration** window on the right-hand side and scroll down to **Query Params - Headers** section.
    - Disable **Use personal access token** toggle and paste **API Access Token** you copied from the **Credentials** page to the **Bearer** field.
    - Scroll up and switch from **Request Body (Form)** to **Request Body (JSON)** tab.

    !!! Note
        As mentioned at the beginning of this mission, we will use **Create Task API** for two purposes:

        - Initiate a new request via custom channel on behalf of customer and trigger Webex CC flow starting a conversation.
        - Append message to the existing conversation on behalf of customer.
        
        In other words, we will use **Create Task API** to simulate sending message interface on customer's side. For example, if the end customer sent those messages via Instagram, Telegram, LinkedIn or any other application.

6. Firstly, let's initiate a new request on behalf of the end customer to trigger Webex CC flow we created above.
    
    - Copy the JSON body below, paste it to **Request Body (JSON)** tab, scroll down and press the **Run** button. This will send a message **Hello, I need help with my order.** to Webex CC and call your flow. 

    !!! Note
        Please replace the following parameters in JSON body below before executing API request:

        - **<The email from your Webex CC lab admin account\>** - **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy"></span></span>**
        - **<Current time in EPOCH format with milliseconds\>** - use [Epoch Converter](https://www.epochconverter.com/){:target="_blank"} to get the timestamp in the proper format. For example, **1796330969000** for December 3, 2026 at 8:49:29 PM UTC.

    ``` JSON
    {
        "origin": {
            "address": "email@example.com",
            "name": "Customer Inc.",
            "type": "customerAddress"
        },
        "destination": {
            "address": "<The email from your Webex CC lab admin account>",
            "name": "Webex CC Inc.",
            "type": "businessAddress"
        },
        "channelProperties": {
            "channelType": "customMessaging",
            "channel": "Common_BYOC_Channel",
            "message": {
                "direction": "inbound",
                "type": "text",
                "text": "Hello, I need help with my order.",
                "timestampEpoch": "<Current time in EPOCH format in milliseconds>"
            }
        }
    }
    ```    

    > **<details><summary>Example of Create Task API request</summary>**
    >
    > Here is the example of **Create Task API** request JSON body for attendee ID **113**:
    >
      ``` JSON
      {
          "origin": {
              "address": "email@example.com",
              "name": "Customer Inc.",
              "type": "customerAddress"
          },
          "destination": {
              "address": "wxcclabs+admin_ID113@gmail.com",
              "name": "Webex CC Inc.",
              "type": "businessAddress"
          },
          "channelProperties": {
              "channelType": "customMessaging",
              "channel": "Common_BYOC_Channel",
              "message": {
                  "direction": "inbound",
                  "type": "text",
                  "text": "Hello, I need help with my order.",
                  "timestampEpoch": "1796646138000"
              }
          }
      }
      ```
    >
    > </details>

    ![BYOC Channel - Create Task](../graphics/Digital_Track/BYOC_Channel_Create_Task.gif)

    Make sure your task has been successfully created, and you received **Response code - 201**.

    **<span style="color: red;">Please copy data.id value from API response as you will need it to send more messages to the agent.</span>**
    **<span style="color: red;">For example, the data.id value from API response below is .</span>**
    
    > **<details><summary>Example of Create Task API response</summary>**
    >
    > Here is the example of a successful **Create Task API** response JSON body for attendee ID **113** and webhook URL **https://usewebhook.com/ac52e535e67c204214ab31283faecbc9**:
    >
      ``` JSON
      {
          "meta": {
              "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98"
          },
          "data": {
              "id": "4155f228-3d06-4989-ac2d-c533446bf80d"
          }
      }
      ```
    >
    > </details>

7. After your flow receives initial message, it will auto-reply with the message **Hello, Please provide your order number.** that we preconfigured when creating the flow. Both messages will be sent to webhook URL provided during subscription registration above. Therefore, switch to the Webhook website tab in your browser and make sure you see both messages there.

    ![BYOC Channel - Check Create Task](../graphics/Digital_Track/BYOC_Channel_Check_Create_Task.gif)

8. Now, let's append an existing conversation with the new message on behalf of the end customer to route it to the queue and engage an agent. We will reply with the text **123456** as an order number.

    !!! Note
        To simplify lab task and flow logic, we do not make any verification within the flow whether provided values really match customer name, email order number format. However, this is a mandatory part of any BYOC implementation in a production environment.

    To do this, navigate to [Append Task Message API](https://developer.webex.com/webex-contact-center/docs/api/v1/tasks-call-control/append-task-message){:target="_blank"} of **Webex Contact Center Developer Portal** and switch to **Request Body (JSON)** tab in the window on the right-hand side. Then copy the JSON body below, paste it to **Request Body (JSON)** tab, scroll down and press the **Run** button:

    !!! Note
        Please replace the following parameters in JSON body below before executing API request:

        - **<The name of your BYOC Entry Point>** - **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_BYOC_Channel">Your_Attendee_ID</span>_BYOC_Channel<span class="copy" title="Click to copy!"></span></span>**
        - **<Current time in EPOCH format with milliseconds>** - use [Epoch Converter](https://developer.webex.com/webex-contact-center/docs/api/v1/tasks-call-control/create-task){:target="_blank"} to get the timestamp in the proper format. For example, **1795636326000**

    ``` JSON
    {
        "channelProperties": {
            "channelType": "customMessaging",
            "channel": "<The name of your BYOC Entry Point>",
            "message": {
                "direction": "inbound",
                "type": "text",
                "text": "123456",
                "timestampEpoch": "<Current time in EPOCH format in milliseconds>"
            }
        }
    }
    ```

    > **<details><summary>Example of Append Task API request</summary>**
    >
    > Here is the example of **Append Task API** request JSON body for attendee ID **113** and webhook URL **https://usewebhook.com/ac52e535e67c204214ab31283faecbc9**:
    >
      ``` JSON
      {
          "placeholder": "placeholder"
      }
      ```
    >
    > </details>

  ![BYOC Channel - Append Task](../graphics/Digital_Track/BYOC_Channel_Append_Task.gif)

    Make sure your task has been successfully created, and you received **Response code - 201**.
    
    > **<details><summary>Example of Append Task API response</summary>**
    >
    > Here is the example of a successful **Append Task API** response JSON body for attendee ID **113** and webhook URL **https://usewebhook.com/ac52e535e67c204214ab31283faecbc9**:
    >
      ``` JSON
      {
          "placeholder": "placeholder"
      }
      ```
    >
    > </details>

9. Switch to the Webhook website tab in your browser and make sure you see the appended messages with order number there.

    ![BYOC Channel - Check Append Task](../graphics/Digital_Track/BYOC_Channel_Check_Append_Task.gif)

10. Switch to the agent desktop browser tab and accept incoming request.

    ![BYOC Channel - Accept Task](../graphics/Digital_Track/BYOC_Channel_Accept_Task.gif)

11. Send messages from the customer to the agent (via **Append Task Message API**) and vice versa (from the agent desktop) to make sure bidirectional message exchange works correctly. Make sure you see all those messages on the Webhook webpage. Then end the conversation in **agent desktop**, select any value from the **Wrap Up Reasons** dropdown list on the right-hand side, and press the **Submit Wrap Up** button.

    ![BYOC Channel - End Task](../graphics/Digital_Track/BYOC_Channel_End_Task.gif)

---
<p style="text-align:center"><strong>Congratulations, you have successfully completed Bring Your Own Channel mission! 🎉🎉 </strong></p>