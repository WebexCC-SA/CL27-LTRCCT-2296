--
#icon: material/folder-open-outline
icon: material/medal
---

## Story
The SMS channel allows customers to communicate with an organization's contact center through text messages rather than traditional voice calls. It introduces an asynchronous, text-based communication channel that allows customers to contact businesses, receive notifications, ask questions, and resolve issues using their mobile phones. Unlike voice interactions, SMS conversations do not necessarily require the customer and agent to be available simultaneously. This gives both parties greater flexibility

Administrator can map an SMS entry point in Control Hub to a published Webex Contact Center Flow Designer flow. An inbound text starts the flow. The flow can reply, wait for another message, and queue the contact for a human agent. The platform manages the conversation and task context.

### Call Flow Overview
1. A new SMS request is initiated by the customer and enters the flow.
2. The flow fetches customer's details from the internal data set pre-uploaded into Webex Contact Center and sends a customized welcome message including menu options to the customer.
3. The customer replies with the selected menu option.
4. The contact center takes one of the following actions depending on the option selected by the customer:
    - Provides account details to the customer (account number, status, expiration date and balance).
    - Routes the request to the queue for further assistance.
    - Ends SMS conversation.

### Mission Details

Your mission is to:

1. Create an SMS flow in Webex Contact center unified flow designer. </br>
2. Map the flow to the SMS Entry Point. </br>
3. Initiate an SMS conversation by sending a text message to the SMS number associated with the Entry Point. </br>
4. Request account status by sending SMS with the proper menu option. </br>
5. Request to communicate with a human agent. </br>
6. Accept SMS request in agent desktop and test message exchange between the customer and the agent. </br>

## Build


1. Log in to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"} by using your admin account. 
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**
   
    !!! Note
        - If you are not signed in to the **Collaboration Control Hub**, **Webex Developer Portal** or **Webex CC Agent Desktop** under your admin account, you will see another login screen with the Webex logo on it where you may need to enter your admin's email address and the password again.
        - Remember to take up the offer from Chrome to save your password.

    ![Login to Collaboration Control Hub](../graphics/Common/Common_CH_Login.gif)

2. Click on the **Contact Center** item under the **SERVICES** section on the left pane. Then navigate to **Flows** under **Customer Experience** section on the left, click on **Manage Flows** dropdown list on the top right and select **Create Flows**.

    ![Create Chat Flow in Collaboration Control Hub](../graphics/Common/Common_CH_Create_Flow.gif)

3. New **Flow creation** tab will be opened. Select **Flow** and **Start from scratch** in that tab and press **Next**.

4. On the **Flow configuration** tab name your flow as <span class="attendee-id-container">**SMS_Flow_<span class="attendee-id-placeholder" data-prefix="SMS_Flow_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Then select **SMS** as a channel type and click on **Create flow**. The new flow with the only **Start Flow** node on the flow canvas will be created.

    !!! Note
        - **Edit** toggle at the top center of the page should be turned on when you create a new flow. If the toggle is off, switch it to on.
        - **Autosave** toggle at the bottom right of the page should also be turned on. If it is off, turn it on.

    ![SMS Channel - Flow Canvas](../graphics/Digital_Track/SMS_Channel_Flow_Canvas.gif)

5.  Click on any empty point at the flow canvas to see **Global flow properties** tab on the right-hand side. Then go to that pane, scroll down and turn on **Enable decryption** toggle. Set **I agree** checkbox in appeared **Important: Debug details data disclosure** window and press **Save**.

6. Scroll down to the **Configuration - Flow Variables** and create the following variables by pressing **Create flow variable** button:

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

7. Add **Data Set Lookup** node from the **Activities** pane on the left to the main flow canvas and set the following node settings:

    > - Choose data set: **Static**
    >
    > - Data set: **Common_Data_Set** from the drop-down list
    >
    > **Data item 1** section:
    >
    > - Variable: **id**
    >
    > - Path expression: **$["{{NewContact.Destination}}"].id**
    >
    > Click **+ Add new** button below to add **Data item 2** section and configure it:
    >
    > - Variable: **status**
    >
    > - Path expression: **$["{{NewContact.Destination}}"].status**
    >
    > Click **+ Add new** button below to add **Data item 3** section and configure it:
    >
    > - Variable: **expiry**
    >
    > - Path expression: **$["{{NewContact.Destination}}"].expiry**
    >
    > Click **+ Add new** button below to add **Data item 4** section and configure it:
    >
    > - Variable: **balance**
    >
    > - Path expression: **$["{{NewContact.Destination}}"].balance**
    >
    > Connect **Start Flow** node output to this node.

    ![SMS Channel - Flow - Data Set Lookup](../graphics/Digital_Track/SMS_Channel_Flow_Data_Set_Lookup.gif)

8. Add **Send SMS** node from the same **Activities** pane and set the following node settings:

    > - Activity label: **SendHello**
    >
    > - Destination information: **Inherit from Start Flow activity**
    >
    > - Origin information: **Inherit from Start Flow activity**
    >
    > - Message type: **Text**
    >
    > - Message content:
    >
      ```
      Hello, Attendee {{id}}!
      Welcome to the account renewal system.
      Please send us a digit to select one of the menu options:
      1 - Chat with an agent;
      2 - Check account status;
      0 - End chat.
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Data Set Lookup** node output to this node.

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
    > Connect **SendHello** node output to this node.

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
    > Connect **ReceiveOption** node output to this node.

    ![SMS Channel - Flow - Menu](../graphics/Digital_Track/SMS_Channel_Flow_Menu.gif)

11. Add **Set Contact Identity** node to the flow and set the following node settings:
    
    > - Channel type: **Social**
    >
    > - Contact name: **Attendee {{id}}**<span class="copy-static" data-copy-text="Attendee {{id}}"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **Menu** node output **1** to this node.

    !!! Note
        Customer identity settings configured in this node will be presented to the agent once they accept SMS request in agent desktop.

    ![SMS Channel - Flow - Set Identity](../graphics/Digital_Track/SMS_Channel_Flow_Set_Identity.gif)

12. Add one more **Send SMS** node to the flow and set the following node settings:

    > - Activity label: **SendSuccessResponse**
    >
    > - Destination information: **Inherit from Start Flow activity**
    >
    > - Origin information: **Inherit from Start Flow activity**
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
    > Connect **Set Contact Identity** node output to this node.

    ![SMS Channel - Flow - Send Success Response](../graphics/Digital_Track/SMS_Channel_Flow_Send_Success_Response.gif)