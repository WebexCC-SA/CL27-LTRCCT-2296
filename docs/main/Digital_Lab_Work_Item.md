---
#icon: material/folder-open-outline
icon: material/medal
---

## Story
Businesses need an ability to inject work items that are not necessarily tied to a messaging channel, and allow contact center agents to handle them. Contact center should also provide reporting to track agent performance when handling those tasks. A new framework called Work Items proposed to manage such non-conversational tasks within Webex Contact Center, allowing businesses to manage, route, monitor, and report on custom work items such as CRM leads, faxes, or other backend tasks. It also allows customization by partners within the Webex Contact Center suite.

### Lab Topology and Work Item Flow Overview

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
2. Create a Work Item task via API to trigger the flow. </br>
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

4. On the **Flow configuration** tab name your flow as <span class="attendee-id-container">**Work_Item_Flow_<span class="attendee-id-placeholder" data-prefix="Work_Item_Flow_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Then select **Common_Work_Item_Channel** as a channel type and click on **Create flow**. The new flow with the only **Start Flow** node on the flow canvas will be created.

    !!! Note
        - **Edit** toggle at the top center of the page should be turned on when you create a new flow. If the toggle is off, switch it to on.
        - **Autosave** toggle at the bottom right of the page should also be turned on. If it is off, turn it on.

    ![Work Item - Flow Canvas](../graphics/Digital_Track/Work_Item_Flow_Canvas.gif)

5. Click on any empty point at the flow canvas to see **Global flow properties** tab on the right-hand side. Then go to that pane, scroll down and turn on **Enable decryption** toggle. Set **I agree** checkbox in appeared **Important: Debug details data disclosure** window and press **Save**.

6.  Scroll down to the **Configuration - Flow Variables** and create the following variable by pressing **Create flow variable** button:

    > - Name - **priority**, Variable type - **String**, Default value - **None**, Agent viewable - **On**, Desktop label - **Order priority**

    ![Work Item - Flow - Create Variables](../graphics/Digital_Track/Work_Item_Flow_Create_Variables.gif)

7. Click on **Start Flow** node on the flow canvas, then scroll down to the **Parse settings** section in the node settings window on the right. Press **+Add parsed variable** button to add a new variable and configure the following parameters:

    > - Flow variable: **priority**
    >
    > - JSON path expression: **$.message.workItemData.orderPriority**<span class="copy-static" data-copy-text="$.message.workItemData.orderPriority"><span class="copy" title="Click to copy!"></span></span>

    !!! Note
        - We fetch the value of **orderPriority** variable just to illustrate how to get access to the variables encapsulated into a JSON passed to Webex CC flow when an external system triggers it by calling Create Task API for Work Item.
        - In the scope of this lab we will use the value of **orderPriority** to assign proper priority to the Work Item task in Webex CC. In the production environment this value can be used to route the call to the proper queue. Also, you can fetch the values of any other variables to implement business logic or take other task routing decision.

    ![Work Item - Flow - Parse Variables](../graphics/Digital_Track/Work_Item_Flow_Parse_Variables.gif)

8. Add **Case** node from **Flow Control** section of the **Activities** pane on the left to the main flow canvas and set the following node settings:

    > **Case** section:
    >
    > - Variable (drop-down list): **priority**
    >
    > **LINK DESCRIPTION** section:
    >
    > - Replace **Case 0** by **High**
    >
    > - Replace **Case 1** by **Low**
    >
    > Connect **Start Flow** node output to this node.

    !!! Note
        We will use this node to define task processing logic in the flow depending on the order priority received via **Start Flow** node.

    ![Work Item - Flow - Case](../graphics/Digital_Track/Work_Item_Flow_Case.gif)

9. Add **Set Contact Priority** node from **Contact handling** section of the same **Activities** pane and set the following node settings:

    > - Activity label: **SetHighPriority**
    >
    > **Contact priority settings** section:
    >
    > - Set the priority of the contact: **Static priority**
    >
    > - Static priority value: **P1 (Priority 1)**
    >
    > Connect **High** output of the **Case** node to this node.

    ![Work Item - Flow - Set High Priority](../graphics/Digital_Track/Work_Item_Flow_Set_High_Priority.gif)

10. Add one more **Set Contact Priority** node to the flow and set the following node settings:

    > - Activity label: **SetLowPriority**
    >
    > **Contact priority settings** section:
    >
    > - Set the priority of the contact: **Static priority**
    >
    > - Static priority value: **P9 (Priority 9)**
    >
    > Connect **Low** output of the **Case** node to this node.

    ![Work Item - Flow - Set Low Priority](../graphics/Digital_Track/Work_Item_Flow_Set_Low_Priority.gif)

11. Add **Queue Contact** node to the flow and configure it in the following way:

    > - Channel type: **Work Item**
    >
    > - **Static queue**
    >
    > - Queue: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Work_Item_Queue">Your_Attendee_ID</span>_Work_Item_Queue<span class="copy" title="Click to copy!"></span></span>** from the drop-down list
    >
    > Connect **all** outputs of **SetHighPriority** and **SetLowPriority** nodes to this node.
    >
    > Connect **Default** and **Undefined Errors** outputs of **Case** node to this node.

    !!! Note
        As mentioned in **Getting Started**, all queues have been preconfigured so you don't need to change any of them at this step.

    ![Work Item - Flow - Queue Contact](../graphics/Digital_Track/Work_Item_Flow_Queue_Contact.gif)

12. Add **End Flow** node and connect **all** outputs of **Queue Contact** node to this node. Then validate and publish the flow:

    > - Enable the **Validation** toggle in the bottom right corner of the flow designer window to check for any potential flow errors and recommendations.
    >
    > - If there are no **Flow Errors** after validation is complete, click on **Publish Flow** next to it.
    >
    > - In the pop-up window, ensure that the **Latest** label is selected in the **Add Version Label(s)** list, then click **Publish Flow**.

    ![Work Item - Flow - End, Validate, Publish](../graphics/Digital_Track/Work_Item_Flow_End_Validate_Publish.gif)

    **<details><summary>Check full Work Item flow</summary>**
    ![Work Item - Flow Overview](../graphics/Digital_Track/Work_Item_Flow_Overview.png)
    </details>

13. Return to the **Contact Center** on Collaboration Control Hub. Go to **Entry Points**, search for your entry point **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Work_Item_Entry_Point">Your_Attendee_ID</span>_Work_Item_Entry_Point<span class="copy" title="Click to copy!"></span></span>** and click on it. In **Entry Point** settings section change the following, then click **Save** button:

    > - Work item routing flow: **Work_Item_Flow_<span class="attendee-id-placeholder">Your_Attendee_ID</span>**
    >
    > - Version label: **Latest**

    ![Work Item - Map Flow to Entry Point](../graphics/Digital_Track/Work_Item_Map_Flow_To_Entry_Point.gif)

## Testing
    
<span style="color: red;">Note: If you have already logged in to Webex CC agent desktop, please skip steps 1–4 below. Otherwise, kindly proceed from <strong>step #1</strong>.</span>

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

5. Log in to [Webex Contact Center Developer Portal](https://developer.webex.com/webex-contact-center/docs/webex-contact-center){:target="_blank"} by using your admin account **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**

    ![Work Item - Login to Webex Developer Portal](../graphics/Common/Common_Login_Webex_Developer_Portal.gif)

6. Navigate to [Create Task API](https://developer.webex.com/webex-contact-center/docs/api/v1/tasks-call-control/create-task){:target="_blank"} of **Webex Contact Center Developer Portal** and make sure you signed in with your admin account.

    !!! Note
        - As mentioned at the beginning of this mission, we will use **Create Task** API to initiate a new Work Item task via Webex CC API on behalf of external system (for example, CRM) and trigger Webex CC flow that defines task processing logic.
        - Also, we will use **Append Task Message** API to update an existing Work Item task and change its parameters. For example, in real environment, after the agent complete necessary changes in CRM, it can update task in Webex CC.
        
        In other words, we will use **Create Task** and **Append Task Message** API to simulate Work Item task creation and update from CRM.

    Firstly, let's create a new Work Item task on behalf of the external CRM, which sends the following parameters to Webex Contact Center:

    > - Customer Name
    >
    > - Customer Email
    >
    > - Order Number
    >
    > - Order Priority
    >
    > - Order Status
    
    - Go to the **Configuration** window on the right-hand side and switch from **Request Body (Form)** to **Request Body (JSON)** tab.
    - Copy the JSON body below, modify necessary parameters and paste it to **Request Body (JSON)** tab.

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
	        "name": "Webex Work Item Inc.",
            "type": "businessAddress"
        },
        "channelProperties": {
            "channelType": "workItem",
            "channel": "Common_Work_Item_Channel",
            "message": {
                "direction": "inbound",
                "type": "work-item-form",
                "workItemData": {
                    "customerName": "John Doe",
                    "customerEmail": "jdoe@customer.com",
                    "orderNumber": "123456",
		            "orderPriority": "High",
                    "orderStatus": "Booked"
                },
                "timestampEpoch": "<Current time in EPOCH format with milliseconds>"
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
	        "name": "Webex Work Item Inc.",
            "type": "businessAddress"
        },
        "channelProperties": {
            "channelType": "workItem",
            "channel": "Common_Work_Item_Channel",
            "message": {
                "direction": "inbound",
                "type": "work-item-form",
                "workItemData": {
                    "customerName": "John Doe",
                    "customerEmail": "jdoe@customer.com",
                    "orderNumber": "123456",
		            "orderPriority": "High",
                    "orderStatus": "Booked"
                },
                "timestampEpoch": "1797533619000"
            }
        }
      }
      ```
    >
    > </details>

    - Go to [Credentials](https://webexcc-sa.github.io/CL27-LTRCCT-2296/Credentials/) page of the lab guide and copy **API Access Token**. 
    - Return to **Create Task** API browser tab, scroll down to **Query Params - Headers** section on the right-hand side.
    - Disable **Use personal access token** toggle and paste **API Access Token** you copied from the **Credentials** page to the **Bearer** field.
    - Scroll down and press the **Run** button.

    ![BYOC Channel - Create Task](../graphics/Digital_Track/Work_Item_Create_Task.gif)

    - Make sure your task has been successfully created, and you received **Response code - 201**.
    - <span style="color: red;">Please copy <strong>data.id</strong> (also known as <strong>Task ID</strong>) value from the API response and save it in a notepad, as you will need it to update the task later. If you miss this value, you will not be able to update Work Item task anymore.</span>
    - <span style="color: green;">For example, the <strong>data.id</strong> (also known as <strong>Task ID</strong>) value from API response below is **ff8d23a1-2743-4b8d-b590-2798b2a39cd3**.</span>
    
    > **<details><summary>Example of Create Task API response</summary>**
    >
    > Here is the example of a successful **Create Task API** response JSON body with **Task ID** - **9bc8768d-fa38-4991-bd3d-87021f5cb442**:
    >
      ``` JSON
      {
          "meta": {
              "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98"
          },
          "data": {
              "id": "9bc8768d-fa38-4991-bd3d-87021f5cb442"
          }
      }
      ```
    >
    > </details>

7. Switch to the agent desktop browser tab and accept incoming request. Open the variable panel at the top of the task panel and make sure you see **Order Priority** variable that we parsed within the flow there.

    ![Work Item - Accept Task](../graphics/Digital_Track/Work_Item_Accept_Task.gif)

8. Now, let's assume that the agent completed all necessary actions for provisioning that new order in CRM and order status has been changed from **Booked** to **Provisioned**. In tis scenario CRM should send task update to Webex Contact Center. We will simulate this by calling **Append Task Message API** API with the **orderStatus** - **Provisioned**.

    To do this, navigate to [Append Task Message API](https://developer.webex.com/webex-contact-center/docs/api/v1/tasks-call-control/append-task-message){:target="_blank"} of **Webex Contact Center Developer Portal**.
    
    - Paste **data.id** (also known as **Task ID**) value you copied after triggering the flow into the **taskId** field in the **Configuration** window on the right-hand side.
    - Switch to **Request Body (JSON)** tab in the same window on the right. Then copy the JSON body below, paste it to **Request Body (JSON)** tab, scroll down and press the **Run** button:

    !!! Note
        Please replace the following parameters in JSON body below before executing API request:

        - **<Current time in EPOCH format with milliseconds>** - use [Epoch Converter](https://developer.webex.com/webex-contact-center/docs/api/v1/tasks-call-control/create-task){:target="_blank"} to get the timestamp in the proper format. For example, **1795636326000**

    ``` JSON
    {
        "channelProperties": {
            "channelType": "workItem",
            "channel": "Common_Work_Item_Channel",
            "message": {
                "type": "work-item-form",
                "direction": "inbound",
                "workItemData": {
                    "orderStatus": "Provisioned"
                },
                "timestampEpoch": "<Current time in EPOCH format with milliseconds>"
            }
        }
    }
    ```

    > **<details><summary>Example of Append Task API request</summary>**
    >
    > Here is the example of **Append Task API** request JSON body with the timestamp **1796673926000**:
    >
      ``` JSON
      {
          "channelProperties": {
              "channelType": "workItem",
              "channel": "Common_Work_Item_Channel",
              "message": {
                  "type": "work-item-form",
                  "direction": "inbound",
                  "workItemData": {
                      "orderStatus": "Provisioned"
                  },
                  "timestampEpoch": "1797533966000"
              }
          }
      }
      ```
    >
    > </details>

    - Go to [Credentials](https://webexcc-sa.github.io/CL27-LTRCCT-2296/Credentials/) page of the lab guide and copy **API Access Token**. 
    - Return to **Append Task Message** API browser tab, scroll down to **Query Params - Headers** section on the right-hand side.
    - Disable **Use personal access token** toggle and paste **API Access Token** you copied from the **Credentials** page to the **Bearer** field.
    - Scroll down and press the **Run** button.

    ![BYOC Channel - Append Task](../graphics/Digital_Track/Work_Item_Append_Task.gif)

    - Make sure your task has been successfully updated, and you received **Response code - 201**.
    
    > **<details><summary>Example of Append Task API response</summary>**
    >
    > Here is the example of a successful **Append Task API** response JSON body:
    >
      ``` JSON
      {
          "meta": {
              "orgId": "e56f00d4-98d8-4b62-a165-d05a41243d98"
          },
          "data": {
              "id": "70c83cf5-7539-4a0d-947b-ecf87407992e"
          }
      }
      ```
    >
    > </details>

9. Switch to the agent desktop browser tab and make sure you see the notification about the task has been updated. Then click on the link to refresh task parameters and ensure that **Order Status** has been changed from **Booked** to **Provisioned**.

    ![Work Item - Append Task](../graphics/Digital_Track/Work_Item_Append_Task.gif)

10. Try to update other parameters of the Work Item task via **Append Task Message API** and make sure you see proper notifications for all such updates in the agent desktop. Then end the conversation in **agent desktop**, select any value from the **Wrap Up Reasons** dropdown list on the right-hand side, and press the **Submit Wrap Up** button.

    ![Work Item - End Task](../graphics/Digital_Track/Work_Item_End_Task.gif)

---
<p style="text-align:center"><strong>Congratulations, you have successfully completed Work Item mission! 🎉🎉 </strong></p>