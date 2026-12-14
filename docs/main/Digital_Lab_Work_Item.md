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

1. Build a Work Item flow in Webex Contact Center unified flow designer. </br>
2. Create a Work Item task via API which triggers that flow and routes it to the queue depending on task parameters. </br>
3. Take the task in agent desktop. </br>
4. Update a Work Item task via API and make sure the agent receives the changes. </br>

### Build