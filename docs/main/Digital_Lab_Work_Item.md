---
#icon: material/folder-open-outline
icon: material/medal
---

## Story
Businesses need an ability to inject work items that are not necessarily tied to a messaging channel, and allow contact center agents to handle them. Contact center should also provide reporting to track agent performance when handling those tasks. A new framework called Work Items proposed to manage such non-conversational tasks within Webex Contact Center, allowing businesses to manage, route, monitor, and report on custom work items such as CRM leads, faxes, or other backend tasks. It also allows customization by partners within the Webex Contact Center suite.

### Lab Topology and Call Flow Overview

1. Acting as an external CRM integrated with Webex CC, lab attendee prepares and initiates new Work Item by creating a Webex CC task with pre-populated form in JSON format via Create Task API. That task triggers Work Item flow in Webex CC.
2. The flow parses provided data, sets proper task priority and routes the task (Work Item) to the queue.
3. An agent takes that queued Work Item.
4. After completing necessary task activities, the CRM updates the Work Item by running Append Task Message API.
5. The agent receives a notification that Work Item form has been updated and refreshes it to see the changes.
6. Agent closes completed task.

!!! Note
    - As you can see, we will simulate external CRM by using Webex CC Developer Portal to call Webex CC API.
    - In production environment you also need to arrange a webhook URL and subscribe it to receive Webex Contact Center **events** via **Subscriptions API** as described in the [Custom Messaging guide](https://developer.webex.com/webex-contact-center/docs/bring-your-own-custom-messaging-channel). That would allow you to get the notification about whether your Work Item task has been created, queued, accepted, ended, failed, etc. However, we skip this step to simplify lab setup and reduce the amount of messages sent to external webhook URL in Bring-Your-Own-Channel lab.

![BYOC Channel - Lab Topology](../graphics/Digital_Track/Work_Item_Lab_Topology.png)

### Mission Details

Your mission is to:

1. Build a flow that routes Work Item task to the queue depending on task parameters in Webex Contact Center unified flow designer. </br>
2. Create a Work Item task via API which triggers the flow. </br>
3. Take the task in agent desktop after it has been routed to the queue. </br>
4. Update a Work Item task via API and make sure the agent receives the changes. </br>

### Build

1. Log in to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"} by using your admin account. 
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**
   
    !!! Note
        - If you are not signed in to the **Collaboration Control Hub**, **Webex Developer Portal** or **Webex CC Agent Desktop** under your admin account, you will see another login screen with the Webex logo on it where you may need to enter your admin's email address and the password again.
        - Remember to take up the offer from Chrome to save your password.

    ![Login to Collaboration Control Hub](../graphics/Common/Common_CH_Login.gif)

2. Click on the **Contact Center** item under the **SERVICES** section on the left pane. Then navigate to **Flows** under **Customer Experience** section on the left, click on **Manage Flows** dropdown list on the top right and select **Create Flows**.

    ![Create Chat Flow in Collaboration Control Hub](../graphics/Common/Common_CH_Create_Flow.gif)

3. New **Flow creation** tab will be opened. Select **Flow** and **Start from scratch** in that tab and press **Next**.

4. On the **Flow configuration** tab name your flow as <span class="attendee-id-container">**Chat_Flow_<span class="attendee-id-placeholder" data-prefix="Chat_Flow_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Then select **Common_Work_Item_Channel** as a channel type and click on **Create Flow**. The new flow with the only **Start Flow** node on the flow canvas will be created.

    !!! Note
        - **Edit** toggle at the top center of the page should be turned on when you create a new flow. If the toggle is off, switch it to on.
        - **Autosave** toggle at the bottom right of the page should also be turned on. If it is off, turn it on.

    ![Work Item - Flow Canvas](../graphics/Digital_Track/Work_Item_Flow_Canvas.gif)

5. Click on any empty point at the flow canvas to see **Global flow properties** tab on the right-hand side. Then go to that pane, scroll down and turn on **Enable decryption** toggle. Set **I agree** checkbox in appeared **Important: Debug details data disclosure** window and press **Save**.

6.  Scroll down to the **Configuration - Flow Variables** and create the following variables by pressing **Create flow variable** button:

    > - Name - **priority**, Variable type - **String**, Default value - **None**, Agent viewable - **On**, Desktop label - **Order priority**

    ![Work Item - Flow - Create Variables](../graphics/Digital_Track/Work_Item_Flow_Create_Variables.gif)

7. Click on **Start Flow** node on the flow canvas, then scroll down to the **Parse settings** section in the node settings window on the right. Press **Add new** button to add new variable and configure the following parameters:

    > - Flow variable: **priority**
    >
    > - JSON path expression: **$.message.workItemData.orderPriority**<span class="copy-static" data-copy-text="$.message.workItemData.orderPriority"><span class="copy" title="Click to copy!"></span></span>

    !!! Note
        - We fetch the value of **orderPriority** variable just to illustrate how to get access to the variables encapsulated into a JSON passed to Webex CC flow when an external system triggers it by calling Create Task API for Work Item.
        - In the scope of this lab we will use the value of **orderPriority** to assign proper priority to the Work Item task in Webex CC. In the production environment this value can be used to route the call to the proper queue. Also, you can fetch the values of any other variables to implement business logic or take other task routing decision.

    ![Work Item - Flow - Parse Variables](../graphics/Digital_Track/Work_Item_Flow_Parse_Variables.gif)

8. Add **Send Custom Message** node from the **Activities** pane on the left to the main flow canvas and set the following node settings:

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