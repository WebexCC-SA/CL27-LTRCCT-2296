---
#icon: material/folder-open-outline
icon: material/medal
---

## Story
The chat channel gives customers a convenient way to contact Webex Contact Center through a chat widget on a website. They can connect with an agent without making a phone call and share information using rich message formats such as text, forms, carousels, and quick replies. These options help customers get support in a way that suits their needs and make it easier to provide the right information.

For administrators, the unified flow designer makes chat flows easier to build, manage, and troubleshoot. Its flexible messaging options help administrators tailor each flow to the needs of their business and its customers.

### Call Flow Overview
1. A new chat request is initiated by the customer and enters the flow.
2. The flow sends a special pre-chat form to the customer asking about their contact details and request topic. *(These details ensure the agent will receive proper information about the customer.)*
3. The customer fills in and submits the pre-chat form.
4. The flow extracts the data from the form, prepares customer contact data for the agent, and routes the request to the queue for further assistance.

### Mission Details

Your mission is to:

1. Create a pre-chat form and build a web chat flow in Webex Contact center unified flow designer. </br>
2. Map the flow to the chat Entry Point. 
3. Embed chat widget script into the web page. </br>
4. Initiate a chat conversation from the web page, fill in and submit pre-chat form.
5. Accept chat request in agent desktop and test message exchange between the customer and the agent. </br>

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

4. On the **Flow configuration** tab name your flow as <span class="attendee-id-container">**Chat_Flow_<span class="attendee-id-placeholder" data-prefix="Chat_Flow_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>** Then select **Chat (web & mobile)** as a channel type and click on **Create flow**. The new flow with the only **Start Flow** node on the flow canvas will be created.

    !!! Note
        - **Edit** toggle at the top center of the page should be turned on when you create a new flow. If the toggle is off, switch it to on.
        - **Autosave** toggle at the bottom right of the page should also be turned on. If it is off, turn it on.

    ![Chat Channel - Flow Canvas](../graphics/Digital_Track/Chat_Channel_Flow_Canvas.gif)

5.  Click on any empty point at the flow canvas to see **Global flow properties** tab on the right-hand side. Then go to that pane, scroll down and turn on **Enable decryption** toggle. Set **I agree** checkbox in appeared **Important: Debug details data disclosure** window and press **Save**.

6. Scroll down to the **Configuration - Flow Variables** and create the following variables by pressing **Create flow variable** button:

    > - Name - **name**, Variable type - **String**
    >
    > - Name - **email**, Variable type - **String**
    >
    > - Name - **topic**, Variable type - **String**

    ![Chat Channel - Flow - Create Variables](../graphics/Digital_Track/Chat_Channel_Flow_Create_Variables.gif)

7. Add **Send Chat** node from the **Activities** pane on the left to the main flow canvas and set the following node settings:

    > - Activity label: **SendForm**
    >
    > - Message Type: **Form**
    >
    > - Form:

    !!! Note
        The JSON code below represents a simple web form with three fields:

        - **Full Name** [text]
        - **Email** [text]
        - **Request topic** [drop-down list]
        
        In this lab, once the customer initiates the chat, this will trigger the flow and **Send Chat** node will show them the form and ask to fill in those three fields one-by-one.
    >
      ``` JSON
      { 
          "reference": "contact-request", 
          "title": "Please provide the details", 
          "fields": [ 
              { 
                  "name": "fullName", 
                  "label": "Full name", 
                  "description": "Full name", 
                  "type": "name", 
                  "mandatory": true 
              }, 
              { 
                  "name": "email", 
                  "label": "Email address", 
                  "description": "Email address", 
                  "type": "email", 
                  "mandatory": true 
              }, 
              { 
                  "name": "level", 
                  "label": "Request topic", 
                  "description": "Choose the request topic", 
                  "type": "dropdown", 
                  "value": [ 
                      "Technical support", 
                      "Order status",
                      "Account balance"
                  ], 
                  "mandatory": true 
              } 
          ]
      }
      ```
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Start Chat** node output to this node.

    ![Chat Channel - Flow - Send Form](../graphics/Digital_Track/Chat_Channel_Flow_Send_Form.gif)

8. Add **Receive Message** node from the same **Activities** pane and set the following node settings:

    > - Activity label: **ReceiveFrom**
    >
    > **Channel details** section:
    >
    > - Channel type: **Chat**
    >
    > - Message type: **Form response**
    >
    > - Wait before timing out: **180** seconds
    >
    > - Append message to transcript: **Enabled**
    >
    > **Parse settings** section (press **+ Add parsed variable** button to add a variable):
    >
    > - Flow variable: **name**
    >
    > - JSON path expression: **$.message.lcFormResponse.fields[0].value**<span class="copy-static" data-copy-text="$.message.lcFormResponse.fields[0].value"><span class="copy" title="Click to copy!"></span></span>
    > <br/><br/>
    > - Flow variable: **email**
    >
    > - JSON path expression: **$.message.lcFormResponse.fields[1].value**<span class="copy-static" data-copy-text="$.message.lcFormResponse.fields[1].value"><span class="copy" title="Click to copy!"></span></span>
    > <br/><br/>
    > - Flow variable: **topic**
    >
    > - JSON path expression: **$.message.lcFormResponse.fields[2].value**<span class="copy-static" data-copy-text="$.message.lcFormResponse.fields[2].value"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **SendForm** node output to this node.

    ![Chat Channel - Flow - Receive Form](../graphics/Digital_Track/Chat_Channel_Flow_Receive_Form.gif)

9. Add **Set Contact Identity** node from the **Activities** pane and set the following node settings:
    
    > - Channel type: **Chat**
    >
    > - Contact details: **Both**
    >
    > - Customer contact information: **{{email}}**<span class="copy-static" data-copy-text="{{email}}"><span class="copy" title="Click to copy!"></span></span>
    >
    > - Contact name: **{{name}}**<span class="copy-static" data-copy-text="{{name}}"><span class="copy" title="Click to copy!"></span></span>
    >
    > Connect **ReceiveForm** node output to this node.

    !!! Note
        Customer identity settings configured in this node will be presented to the agent once they accept chat request in agent desktop.

    ![Chat Channel - Flow - Set Identity](../graphics/Digital_Track/Chat_Channel_Flow_Set_Identity.gif)

10. Add one more **Send Chat** node to the flow and set the following node settings:

    > - Activity label: **SendSuccessResponse**
    >
    > - Message type: **Text**
    >
    > - Message text: **Thank you for providing the information. We appreciate your patience. One of our agents will join the chat shortly to assist you.**<span class="copy-static" data-copy-text="Thank you for providing the information. We appreciate your patience. One of our agents will join the chat shortly to assist you."><span class="copy" title="Click to copy!"></span></span>
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect **Set Customer Identity** node output to this node.

    ![Chat Channel - Flow - Send Success Response](../graphics/Digital_Track/Chat_Channel_Flow_Send_Success_Response.gif)

11. Add one more **Send Chat** node to the flow and set the following node settings:

    > - Activity label: **SendErrorResponse**
    >
    > - Message type: **Text**
    >
    > - Message text: **It looks like an issue may have occurred during the chat. One of our agents will join shortly to investigate and assist you. Thank you for your patience.**<span class="copy-static" data-copy-text="It looks like an issue may have occurred during the chat. One of our agents will join shortly to investigate and assist you. Thank you for your patience."><span class="copy" title="Click to copy!"></span></span>
    >
    > - Append message to transcript: **Enabled**
    >
    > Connect all **Timeout** and **Undefined Error** outputs of **SendForm**, **ReceiveForm** and **Set Customer Identity** nodes to this node.

    ![Chat Channel - Flow - Send Error Response](../graphics/Digital_Track/Chat_Channel_Flow_Send_Error_Response.gif)

12. Add **Queue Contact** node to the flow and configure it in the following way:

    > - Channel type: **Chat**
    >
    > - **Static queue**
    >
    > - Queue: **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Chat_Queue">Your_Attendee_ID</span>_Chat_Queue<span class="copy" title="Click to copy!"></span></span>** from the drop-down list
    >
    > Connect **all** outputs of **SendSuccessResponse** and **SendErrorResponse** nodes to this node.

    !!! Note
        As mentioned in **Getting Started**, all queues have been preconfigured so you don't need to change any of them at this step.

    ![Chat Channel - Flow - Queue Contact](../graphics/Digital_Track/Chat_Channel_Flow_Queue_Contact.gif)

13. Add **End Flow** node and connect **all** outputs of **Queue Contact** node to this node. Then validate and publish the flow:

    > - Enable the **Validation** toggle in the bottom right corner of the flow designer window to check for any potential flow errors and recommendations.
    >
    > - If there are no **Flow Errors** after validation is complete, click on **Publish Flow** next to it.
    >
    > - In the pop-up window, ensure that the **Latest** label is selected in the **Add Version Label(s)** list, then click **Publish Flow**.

    ![Chat Channel - Flow - End, Validate, Publish](../graphics/Digital_Track/Chat_Channel_Flow_End_Validate_Publish.gif)

    **<details><summary>Check full Chat flow</summary>**
    ![Chat Channel - Flow Overview](../graphics/Digital_Track/Chat_Channel_Flow_Overview.png)
    </details>

14. Return to the **Contact Center** on Collaboration Control Hub. Go to **Entry Points**, search for your entry point **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Chat_Entry_Point">Your_Attendee_ID</span>_Chat_Entry_Point<span class="copy" title="Click to copy!"></span></span>** and click on it. In **Entry Point** settings section change the following, then click **Save** button:

    > - Chat routing flow: replace current value by **Chat_Flow_<span class="attendee-id-placeholder">Your_Attendee_ID</span>**
    >
    > - Version label: **Latest**

    ![Chat Channel - Map Flow to Entry Point](../graphics/Digital_Track/Chat_Channel_Map_Flow_To_Entry_Point.gif)

## Testing

**<span style="color: red;">Note: If you have already logged in to Webex CC agent desktop, please skip steps 1–4 below. Otherwise, kindly proceed from step #1.</span>**

1. Launch agent desktop by clicking on **Desktop** cross-launch link in **Quick Links** section **Control Hub**.

    ![Common - Login to Agent Desktop](../graphics/Lab1/RunAgentDesktop.gif)

2. Select team **<span class="attendee-id-placeholder">Your_Attendee_ID</span>_Team**. Click **Submit**. 

3. Allow notifications and browser to access Microphone by clicking **Allow** in the relevant pop-up prompts.<br>

4. Make your agent **Available** for all channels so you can accept digital channel requests or answer voice calls.

    !!! Note
        - Remember that your **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>** admin user has a Premium Agent license assigned, hence can play 2 roles in your lab - an admin and an agent.<br>
        - You need to log in to **Webex Contact Center Desktop** only one time during the lab. The system is configured to keep your agent session active for the entire duration of the lab.<br>
        - If you are logged out for any reason (for example, due to a network issue, manual logout, or closing the browser tab), launch **Desktop** using the cross-launch link from **Control Hub**, as described above.<br>

5. Navigate to the **Contact Center** on Collaboration Control Hub. Then click **Assets** under the **DIGITAL SETTINGS** on the left pane and find your web chat asset **<span class="attendee-id-container"><span class="attendee-id-placeholder" data-suffix="_Chat_Asset">Your_Attendee_ID</span>_Chat_Asset<span class="copy" title="Click to copy!"></span></span>**.

6. Click on the chat asset you found, go to **Installation** tab and press **Copy** button under the **Installation Script** field to copy the script to the clipboard.

    ![Chat Channel - Copy Installation Script](../graphics/Digital_Track/Chat_Channel_Copy_Installation_Script.gif)

7. Open a new tab in your web browser and navigate to a [**Website Template**](https://www.w3schools.com/html/tryit.asp?filename=tryhtml_intro){:target="_blank"}.

8. Paste the installation script you copied above between the paragraph closing HTML tag **`</p>`** and body closing tag **`</body>`** in the left window. Then press **Run >** button at the top of it and wait for a few seconds. Chat widget bubble will appear in the bottom right corner of the right window.

    !!! Note
        - If chat bubble did not appear, check and make sure the script is pasted to the proper place of the window on the left-hand side and press **Run >** button again. If this does not help, please ask lab proctor for assistance.
        - For clarity, we placed the agent desktop on the left-hand side and the website template on the right-hand side in the image below. You can open each of them in full-screen mode during the lab for your convenience.

    ![Chat Channel - Install Script](../graphics/Digital_Track/Chat_Channel_Install_Script.gif)

9. Click on the chat bubble to open the widget and press **Start Chat** button there to initiate a chat. You should receive the web form asking you to provide **Full Name**, **Email**, and **Request Topic** (you need to select one of the pre-defined topics from the drop-down list) one-by-one.

    !!! Note
        - There is no need to provide your real name or email in the form. Feel free to enter fictitious data.
        - Click on the **>** button next to the field after providing a value for it instead of pressing **Enter** on the keyboard.

10. Once the web form is completed, your chat request will be queued and then routed to the agent. Switch to the browser tab with the agent desktop and accept incoming chat request. Then send messages from the customer to the agent and vice versa to make sure bidirectional message exchange works correctly.

    ![Chat Channel - Initiate Chat](../graphics/Digital_Track/Chat_Channel_Initiate_Chat.gif)

11.  End the conversation in **agent desktop**, select any value from the **Wrap Up Reasons** dropdown list on the right-hand side, and press the **Submit Wrap Up** button.

---
<p style="text-align:center"><strong>Congratulations, you have successfully completed Web Chat Channel mission! 🎉🎉 </strong></p>