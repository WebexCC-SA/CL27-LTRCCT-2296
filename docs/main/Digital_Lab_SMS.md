---
#icon: material/folder-open-outline
icon: material/medal
---

## Story
The SMS channel allows customers to communicate with an organization's contact center through text messages rather than traditional voice calls. It introduces an asynchronous, text-based communication channel that allows customers to contact businesses, receive notifications, ask questions, and resolve issues using their mobile phones. Unlike voice interactions, SMS conversations do not necessarily require the customer and agent to be available simultaneously. This gives both parties greater flexibility

An administrator can map an SMS entry point in Control Hub to a published SMS flow created in Webex Contact Center unified flow designer. An inbound text starts the flow. The flow can reply, wait for another message, and queue the contact for a human agent. The platform manages the conversation and task context.

### SMS Flow Overview
1. A new SMS request is initiated by the customer and enters the flow.
2. The flow fetches the customer's details from the internal data set pre-uploaded into Webex Contact Center and sends a customized welcome message including menu options to the customer.
3. The customer replies with the selected menu option.
4. The contact center takes one of the following actions depending on the option selected by the customer:
    - Provides account details to the customer (account number, status, expiration date and balance).
    - Routes the request to the queue for further assistance.
    - Ends the SMS conversation.

### Mission Details

Your mission is to:

1. Create an SMS flow in Webex Contact Center Unified Flow Designer. </br>
2. Map the flow to the SMS Entry Point. </br>
3. Initiate an SMS conversation by sending a text message to the SMS number associated with the Entry Point. </br>
4. Request account status by sending an SMS with the proper menu option. </br>
5. Request to communicate with a human agent. </br>
6. Accept the SMS request in the agent desktop and test message exchange between the customer and the agent. </br>

## Build

1. Log in to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"} by using your admin account. 
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**
   
    !!! Note
        - If you are not signed in to the **Collaboration Control Hub**, **Webex Developer Portal** or **Webex CC Agent Desktop** under your admin account, you will see another login screen with the Webex logo on it where you may need to enter your admin's email address and the password again.
        - Remember to take up the offer from Chrome to save your password.

    ![Login to Collaboration Control Hub](../graphics/Common/Common_CH_Login.gif)

2. Click on the **Contact Center** item under the **SERVICES** section on the left pane. Then navigate to **Flows** under **Customer Experience** section on the left, click on **Manage Flows** dropdown list on the top right and select **Create Flows**.

    ![Create Chat Flow in Collaboration Control Hub](../graphics/Common/Common_CH_Create_Flow.gif)

3. A new **Flow creation** tab will open. Select **Flow** and **Start from scratch** in that tab and press **Next**.

4. On the **Flow configuration** tab, name your flow <span class="attendee-id-container">**SMS_Flow_<span class="attendee-id-placeholder" data-prefix="SMS_Flow_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. Then select **SMS** as a channel type and click on **Create flow**. The new flow with the only **Start Flow** node on the flow canvas will be created.

    !!! Note
        - **Edit** toggle at the top center of the page should be turned on when you create a new flow. If the toggle is off, switch it to on.
        - **Autosave** toggle at the bottom right of the page should also be turned on. If it is off, turn it on.

    ![SMS Channel - Flow Canvas](../graphics/Digital_Track/SMS_Channel_Flow_Canvas.gif)

5.  Click on any empty point on the flow canvas to see **Global flow properties** tab on the right-hand side. Then go to that pane, scroll down and turn on **Enable decryption** toggle. Select the **I agree** checkbox in the displayed **Important: Debug details data disclosure** window and press **Save**.

6. Scroll down to the **Configuration - Flow Variables** and create the following variables by clicking the **Create flow variable** button:

    > - Name - **menu**, Variable type - **String**
    >
    > - Name - **id**, Variable type - **String**
    >
    > - Name - **status**, Variable type - **String**, Agent Viewable - **On**, Desktop label - **Account status** 
    >
    > - Name - **expiry**, Variable type - **String**, Agent Viewable - **On**, Desktop label - **Valid till**
    >
    > - Name - **balance**, Variable type - **String**, Agent Viewable - **On**, Desktop label - **Account balance**

    ![SMS Channel - Flow - Create Variables](../graphics/Digital_Track/SMS_Channel_Flow_Create_Variables.gif)

7. Add **Data Set Lookup** node from the **Activities** pane on the left onto the main flow canvas and set the following node settings:

    > - Choose data set: **Static**
    >
    > - Data set: **Common_Data_Set** from the drop-down list
    >
    > **Data item 1** section:
    >
    > - Variable: **id**
    >
    > - Path expression: **$.["{{NewContact.Destination}}"].id**<span class="copy-static" data-copy-text="$.[&quot;{{NewContact.Destination}}&quot;].id"><span class="copy" title="Click to copy!"></span></span>
    >
    > Click **+ Add new** button below to add **Data item 2** section and configure it:
    >
    > - Variable: **status**
    >
    > - Path expression: **$.["{{NewContact.Destination}}"].status**<span class="copy-static" data-copy-text="$.[&quot;{{NewContact.Destination}}&quot;].status"><span class="copy" title="Click to copy!"></span></span>
    >
    > Click **+ Add new** button below to add **Data item 3** section and configure it:
    >
    > - Variable: **expiry**
    >
    > - Path expression: **$.["{{NewContact.Destination}}"].expiry**<span class="copy-static" data-copy-text="$.[&quot;{{NewContact.Destination}}&quot;].expiry"><span class="copy" title="Click to copy!"></span></span>
    >
    > Click **+ Add new** button below to add **Data item 4** section and configure it:
    >
    > - Variable: **balance**
    >
    > - Path expression: **$.["{{NewContact.Destination}}"].balance**<span class="copy-static" data-copy-text="$.[&quot;{{NewContact.Destination}}&quot;].balance"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect the **Start Flow** node output to this node.

    ![SMS Channel - Flow - Data Set Lookup](../graphics/Digital_Track/SMS_Channel_Flow_Data_Set_Lookup.gif)

8. Add **Send SMS** node from the same **Activities** pane and set the following node settings:

    > - Activity label: **SendHello**
    >
    > **Destination information** section:
    >
    > - To number: **Inherit from Start Flow activity**
    >
    > **Origin information** section:
    >
    > - Entry Point: **Inherit from Start Flow activity**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message content:
    >
      ```
      Hello, Attendee {{id}}!
      Welcome to SMS account lookup.
      Please send us a digit to select one of the menu options:
      1 - chat with an agent;
      2 - check account status;
      0 - end chat.
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect the top output of the **Data Set Lookup** node to this node.

    ![SMS Channel - Flow - Send Hello](../graphics/Digital_Track/SMS_Channel_Flow_Send_Hello.gif)

9. Add **Receive Message** node to the flow and set the following node settings:

    > - Activity label: **ReceiveOption**
    >
    > **Channel details** section:
    >
    > - Channel type: **Social**
    >
    > - Channel: **SMS**
    >
    > - Wait before timing out: **180** seconds
    >
    > - Append message to transcript: **Enabled**
    >
    > **Parse settings** section (press **+ Add parsed variable** button to add a variable):
    >
    > - Flow variable: **menu**
    >
    > - JSON path expression: **$.message.text**<span class="copy-static" data-copy-text="$.message.text"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect the top output of the **SendHello** node to this node.

    ![SMS Channel - Flow - Receive Option](../graphics/Digital_Track/SMS_Channel_Flow_Receive_Option.gif)

10. Add **Case** node to the flow and set the following node settings:

    > - Variable: **menu**
    >
    > **LINK DESCRIPTION** section:
    >
    > - Replace **Case 0** by **1**
    >
    > - Replace **Case 1** by **2**
    >
    > - Press **+ Add new** button to add one more link description and replace **Case 2** by **0**
    >
    > Connect the top output of the **ReceiveOption** node to this node.

    ![SMS Channel - Flow - Menu](../graphics/Digital_Track/SMS_Channel_Flow_Menu.gif)

11. Add **Set Contact Identity** node to the flow and set the following node settings:
    
    > - Channel type: **Social**
    >
    > - Contact name: **Attendee {{id}}**<span class="copy-static" data-copy-text="Attendee {{id}}"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **Case** node output **1** to this node.

    !!! Note
        Customer name configured in this node will be presented to the agent once they accept SMS request in agent desktop.

    ![SMS Channel - Flow - Set Identity](../graphics/Digital_Track/SMS_Channel_Flow_Set_Identity.gif)

12. Add one more **Send SMS** node to the flow and set the following node settings:

    > - Activity label: **SendSuccessResponse**
    >
    > **Destination information** section:
    >
    > - To number: **Inherit from Start Flow activity**
    >
    > **Origin information** section:
    >
    > - Entry Point: **Inherit from Start Flow activity**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message content:
    >
      ```
      Thank you. We appreciate your patience. One of our agents will contact you shortly to assist you.
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect the top output of the **Set Contact Identity** node to this node.

    ![SMS Channel - Flow - Send Success Response](../graphics/Digital_Track/SMS_Channel_Flow_Send_Success_Response.gif)

13. Add **Queue Contact** node to the flow and configure it in the following way:

    > - Channel type: **Social**
    >
    > - **Static queue**
    >
    > - Queue: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Social_Queue">Your_Attendee_ID</span>_Social_Queue<span class="copy" title="Click to copy!"></span></span>** from the drop-down list
    >
    > Connect **all** outputs of **SendSuccessResponse** node to this node.

    !!! Note
        As mentioned in **Getting Started**, all queues have been preconfigured so you don't need to change any of them at this step.

    ![SMS Channel - Flow - Queue Contact](../graphics/Digital_Track/SMS_Channel_Flow_Queue_Contact.gif)

14. Add one more **Send SMS** node to the flow and set the following node settings:

    > - Activity label: **SendStatus**
    >
    > **Destination information** section:
    >
    > - To number: **Inherit from Start Flow activity**
    >
    > **Origin information** section:
    >
    > - Entry Point: **Inherit from Start Flow activity**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message content:
    >
      ```
      Your account details:
      - Number: {{id}}
      - Valid till: {{expiry}}
      - Status: {{status}}
      - Balance: ${{balance}}

      Please send us a digit to select one of the menu options:
      1 - chat with an agent;
      2 - check account status;
      0 - end chat.
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Case** node output **2** to this node.
    >
    > Connect the top output of this node to the input of **ReceiveOption** node.

    ![SMS Channel - Flow - Send Status](../graphics/Digital_Track/SMS_Channel_Flow_Send_Status.gif)

15. Add one more **Send SMS** node to the flow and set the following node settings:

    > - Activity label: **SendErrorResponse**
    >
    > **Destination information** section:
    >
    > - To number: **Inherit from Start Flow activity**
    >
    > **Origin information** section:
    >
    > - Entry Point: **Inherit from Start Flow activity**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message content:
    >
      ```
      It looks like an issue may have occurred. One of our agents will contact you shortly to investigate and assist you. Thank you for your patience.
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Data not found** and **Undefined error** outputs of the **Data Set Lookup** node to this node.
    >
    > Connect **Timeout** and **Undefined error** outputs of the **SendHello** and **ReceiveOption** nodes to this node.
    >
    > Connect **Default** and **Undefined error** outputs of the **Case** node to this node.
    >
    > Connect **Undefined error** output of the **Set Contact Identity** and **SendStatus** nodes to this node.
    >
    > Connect **all** outputs of this node to the input of **Queue Contact** node.

    ![SMS Channel - Flow - Send Error Response](../graphics/Digital_Track/SMS_Channel_Flow_Send_Error_Response.gif)

16. Add one more **Send SMS** node to the flow and set the following node settings:

    > - Activity label: **SendGoodbye**
    >
    > **Destination information** section:
    >
    > - To number: **Inherit from Start Flow activity**
    >
    > **Origin information** section:
    >
    > - Entry Point: **Inherit from Start Flow activity**
    >
    > **Message configuration** section:
    >
    > - Message type: **Text**
    >
    > - Message content:
    >
      ```
      Thank you for reaching out!
      Have a great rest of your day.
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Menu** node output **0** to this node.
    >
    > Connect **Timeout** output of the **SendStatus** node to this node.

    ![SMS Channel - Flow - Send Goodbye](../graphics/Digital_Track/SMS_Channel_Flow_Send_Goodbye.gif)

17. Add **End Flow** node and connect **all** outputs of **Queue Contact** node to this node.

    ![SMS Channel - Flow - End](../graphics/Digital_Track/SMS_Channel_Flow_End.gif)

18. Add **Disconnect Contact** node and connect **all** outputs of **SendGoodbye** node to this node.

    ![SMS Channel - Flow - Disconnect](../graphics/Digital_Track/SMS_Channel_Flow_Disconnect.gif)

19. Validate and publish the flow:

    > - Enable the **Validation** toggle in the bottom right corner of the flow designer window to check for any potential flow errors and recommendations.
    >
    > - If there are no **Flow Errors** after validation is complete, click on **Publish Flow** next to it.
    >
    > - In the pop-up window, ensure that the **Latest** label is selected in the **Add Version Label(s)** list, then click **Publish Flow**.

    ![SMS Channel - Flow - Validate and Publish](../graphics/Digital_Track/SMS_Channel_Flow_Validate_Publish.gif)

20. Return to the **Contact Center** on Collaboration Control Hub. Go to **Entry Points**, search for your entry point **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_SMS_Entry_Point">Your_Attendee_ID</span>_SMS_Entry_Point<span class="copy" title="Click to copy!"></span></span>** and click on it. In **Entry Point** settings section change the following, then click **Save** button:

    > - SMS routing flow: replace current value by **SMS_Flow_<span class="attendee-id-placeholder">Your_Attendee_ID</span>**
    >
    > - Version label: **Latest**

    ![SMS Channel - Map Flow to Entry Point](../graphics/Digital_Track/SMS_Channel_Map_Flow_To_Entry_Point.gif)

## Testing

**<span style="color: red;">Note: If you have already logged in to Webex CC agent desktop, please skip steps 1�4 below. Otherwise, kindly proceed from step #1.</span>**

1. Launch agent desktop by clicking on **Desktop** cross-launch link in **Quick Links** section **Control Hub**.

    ![Common - Login to Agent Desktop](../graphics/Lab1/RunAgentDesktop.gif)

2. Select team **<span class="attendee-id-placeholder">Your_Attendee_ID</span>_Team**. Click **Submit**. 

3. Allow notifications and browser to access the microphone by clicking **Allow** in the relevant pop-up prompts.<br>

4. Make your agent **Available** for all channels so you can accept digital channel requests or answer voice calls.

    !!! Note
        - Remember that your **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>** admin user has a Premium Agent license assigned, hence can play 2 roles in your lab - an admin and an agent.<br>
        - You need to log in to **Webex Contact Center Desktop** only one time during the lab. The system is configured to keep your agent session active for the entire duration of the lab.<br>
        - If you are logged out for any reason (for example, due to a network issue, manual logout, or closing the browser tab), launch **Desktop** using the cross-launch link from **Control Hub**, as described above.<br>

5. Send an SMS from your mobile phone to the **SMS Number** specified on the **Credentials** tab of the lab guide and make sure you received the welcome message defined in the **SendHello** node in the flow.
  
    !!! Note
        - For simplicity we do not check the content of your initial SMS message within the flow, so you can send any text just to trigger the flow in Webex Contact Center. In a production environment, the content of each SMS message should be analyzed to check which information has been provided by the customer and determine which additional relevant details to request.
        - Depending on your mobile provider and the country where your mobile number is registered, SMS messages from Webex Contact Center may arrive from an anonymous number. **Don’t reply to that number.** Send your messages **only** to the **SMS Number** listed on the **Credentials** tab of this lab guide.

    For example, here is the text of the welcome message for the lab participant with attendee ID **113**:

    ```
    Hello, Attendee 113!
    Welcome to SMS account lookup.
    Please send us a digit to select one of the menu options:
    1 - chat with an agent;
    2 - check account status;
    0 - end chat.
    ```

6. Send digit **2** to the **SMS Number** specified on the **Credentials** tab of the lab guide to receive account status.
   
    For example, here is the text of account status message for the lab participant with attendee ID **113**:

    ```
    Your account details:
    - Number: 113
    - Valid till: 28.02.2027
    - Status: Pending
    - Balance: $11.02
    
    Please send us a digit to select one of the menu options:
    1 - chat with an agent;
    2 - check account status;
    0 - end chat.
    ```

7. Send digit **1** to the **SMS Number** specified on the **Credentials** tab of the lab guide to engage a human agent. Switch to the browser tab with the agent desktop and accept incoming SMS request. Then send SMS messages from the customer to the agent and vice versa to make sure bidirectional message exchange works correctly.

    ![SMS Channel - Accept SMS Request](../graphics/Digital_Track/SMS_Channel_Accept_SMS_Request.gif)

8.  End the conversation in **agent desktop**, select any value from the **Wrap Up Reasons** drop-down list on the right-hand side, and press the **Submit Wrap Up** button.

---
<p style="text-align:center"><strong>Congratulations, you have successfully completed the SMS Channel mission! 🎉🎉 </strong></p>