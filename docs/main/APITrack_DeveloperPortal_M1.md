---
#icon: material/folder-open-outline
icon: material/medal
---
<script>
  const attendID = localStorage.getItem('attendeeID');
   
  if (attendID) {
    const json = {
      name: `AddressBook_${attendID}`,
      parentType: "ORGANIZATION"
    };
  } else {
    const json = {
      name: `AddressBook_<Your_Attendee_ID>`,
      parentType: "ORGANIZATION"
    };
  }
  document.getElementById("json-addr-book").textContent = JSON.stringify(json, null, 2);
</script>

🚨 **<span style="color: red;">Important Lab Dependency</span>**

 This mission requires configuration created in the following missions:

 - **<span style="color: green;">NO DEPENDENCY</span>**

---

# Using Webex Contact Center Developer Portal

## Story

Webex Contact Center APIs enable automation, customization, and integration with external applications. By leveraging these APIs, administrators can streamline processes, enhance agent efficiency, and improve customer interactions. In this introduction mission, we will explore how to interact with the Developer Portal and execute different types of API calls.


## Mission Details
In this mission, attendees will learn how to interact with Webex Contact Center APIs by performing API calls via the [**Developer Portal**](https://developer.webex.com/){:target="_blank"}. Specifically, we will work with the Address Book feature.

**<details><summary>Good to Know <span style="color: orange;">[Optional]</span></summary>**

**Understanding API Calls with Real-Life Comparisons**

APIs (Application Programming Interfaces) allow different systems to communicate by sending and receiving structured requests. Here are the most common API call types, explained with real-world analogies:

1. **GET – Retrieving Information**</br>
**Analogy**: Checking your bank balance at an ATM. You request information, and the system provides it without making any changes.</br>
**Example Use Case**: Retrieving a customer’s interaction history in Webex Contact Center before routing their call.</br>

2. **POST – Creating New Data**</br>
**Analogy**: Ordering a new item online. You submit details, and a new order (or record) is created in the system.</br>
**Example Use Case**: Creating a new customer support ticket when an issue is reported during a call.</br>

3. **PUT – Updating Existing Data**</br>
**Analogy**: Changing your home address in an online banking system. Instead of adding a new address, the existing one is replaced.</br>
**Example Use Case**: Updating a customer’s preferred contact method in a CRM system.</br>

4. **PATCH – Modifying Partial Data**</br>
**Analogy**: Updating your phone number on a social media profile without changing other details like your name or email.</br>
**Example Use Case**: Changing only the priority level of an existing support ticket.</br>

5. **DELETE – Removing Data**</br>
**Analogy**: Canceling a hotel reservation. The record is removed, preventing further use.</br>
**Example Use Case**: Deleting a scheduled callback request if the customer no longer needs assistance.</br>

6. **Webhooks – Automated Notifications**</br>
**Analogy**: Receiving an SMS alert when your package is out for delivery. Instead of requesting updates repeatedly, you get notified when something happens.</br>
**Example Use Case**: Notifying an agent when a VIP customer joins the queue.</br>

7. **SEARCH API (GraphQL Queries) – Retrieving Specific Data Efficiently**</br>
**Analogy**: Using a restaurant menu app to filter only "vegan dishes under $10" instead of browsing the entire menu. Unlike traditional GET requests that return all data, GraphQL allows users to request exactly what they need.</br>
**Example Use Case**: Searching for all unresolved support tickets assigned to a specific agent without loading unnecessary ticket details.</br>

 [**GraphQL Schema**](https://github.com/WebexSamples/webex-contact-center-api-samples/tree/main/reporting-samples/graphql-sample/DataDictionary){:target="_blank"}


APIs streamline operations by automating tasks, integrating systems, and enhancing customer experiences. Understanding these core calls helps optimize workflows in platforms like Webex Contact Center.
</details>

---

## Build

### Create a New Address Book entity by using POST

1. Open [**Developer Portal**](https://developer.webex.com/){:target="_blank"} and click on **Sign In**. 
   Your login will be of the format **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**. You will see another login screen where you may need to enter the email address again and the password provided to you.

2. Click on the little arrow next to **Documentation** dropdown menu, then select choose **Webex Contact Center** under **Customer Experience** section. 

    ![profiles](../graphics/Lab2/DevPortalLogin.gif)

3. On Menu panel on the left, scroll down to **API Reference** section and click on **Configuration** then **Adress Book**. Look at the list of available API calls.

    !!!Note
        **Address Book Overview**</br>
        Address Book is available in the Webex Contact Center Agent Desktop. Agents can make outbound calls using Address Books, selecting numbers from pre-configured lists instead of entering them manually in the **Start a New Call** field. Administrators can configure and manage Address Books via the Webex Contact Center APIs.

4. Scroll down and click on **Create a new Address Book**, then click on **Request Body (JSON)** on the right.

    ![profiles](../graphics/Lab2/DevPortal_TryOut.gif)

5. On the right-hand side you find **Configuration** section where you need to fill the following:
    
    >
    > **orgid** is auto-populated based on your admin user login.
    >  
    > - name: **<span class="attendee-id-container">AddressBook_<span class="attendee-id-placeholder" data-prefix="AddressBook_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**
    >
    > - parentType: **ORGANIZATION**
    >
    > You can leave other fields as they are. 

6. Scroll to the bottom and click **Run**. If everything is set correctly you should get **Response: 201**.
    
    >
    > Example of the expected response: **201 Response**
    ``` JSON
    {
      "organizationId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
      "id": "4aa50a6b-a520-4221-bc9d-a050c111061f",
      "version": 0,
      "name": "AddressBook_140",
      "parentType": "ORGANIZATION",
      "createdTime": 1738585491913,
      "lastUpdatedTime": 1738585491913
    }
    ```

    ![profiles](../graphics/Lab2/DevPortal_AddressBookCreate.gif)

7. Switch to [Webex Control Hub](https://admin.webex.com){:target="\_blank"} and navigate to **Address Book** under **Desktop Experience Section**. Locate your new created **<span class="attendee-id-container">AddressBook_<span class="attendee-id-placeholder" data-prefix="AddressBook_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**

8. You should see your new created **<span class="attendee-id-container">AddressBook_<span class="attendee-id-placeholder" data-prefix="AddressBook_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. There are still no Address Book entries so let's add them.

9. On the same **Address Book** configuration page, copy the **AddressBook_<span class="attendee-id-placeholder">AddressBook_</span>** **ID** into notepad.

    ![profiles](../graphics/Lab2/DevPortal_VerifyAB.gif)

10. Switch to **Developer Portal** and select **Address Book** again from left menu pane.

11. Click on **Create a new Address Book Entry**

12. On the right-hand side you find **Configuration** section where you need to fill the following:
    
    >
    > - **orgid** is auto-populated based on your admin user login.
    >  
    > - addressBookId: <span style="color: red;"> paste addressBookId you copied on <strong>step 9</strong></span>
    >
    > - name: **TAC Support**<span class="copy-static" data-copy-text="TAC Support"><span class="copy" title="Click to copy!"></span></span>
    >
    > - number: **+14085267209**<span class="copy-static" data-copy-text="+14085267209"><span class="copy" title="Click to copy!"></span></span>
    >
    > You can leave other fields as they are. 
    >
    > Example of the expected Response: **201 Response**
    ``` JSON
    {
      "organizationId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
      "id": "133ec7d9-7873-40b6-be40-43e071430268",
      "version": 0,
      "name": "TAC Number",
      "number": "+14085267209",
      "createdTime": 1738773041509,
      "lastUpdatedTime": 1738773041509
    }
    ```

    ![profiles](../graphics/Lab2/DevPortal_CreateABEntry.gif)

13. Switch to [Webex Control Hub](https://admin.webex.com){:target="\_blank"}. Open the configuration page of your **<span class="attendee-id-container">AddressBook_<span class="attendee-id-placeholder" data-prefix="AddressBook_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**. 

14. Either re-enter the page by switching to any other configuration menu and return back to the address book or **refresh** the page.

15. You should see your new created **Entry List** with name **TAC Number** and Contact Number **+14085267209**.

    ![profiles](../graphics/Lab2/DevPortal_VerifyABEntry.gif)

---

### Retrieve Address Book Entry by ID (GET)

We will retrieve information about your newly created address book using a GET API call.

1. Switch back to **Developer Portal** and select **Address Book** again from left menu pane.

2. Locate and click on **Get specific Address Book by ID**.

3. In **Configuration** section fill the following:

    > - **orgid** is auto-populated based on your admin user login.
    >  
    > - Id: <span style="color: red;"> paste addressBookId you copied on step 9 of <strong>Create a New Address Book</strong> part of this mission.</span>
    >
    > Example of the expected Response: **200 Response**
    ``` JSON
    {
      "id": "115358d7-5c46-4988-9a50-e7f40c3b7daf",
      "name": "AddressBook_140",
      "description": "",
      "parentType": "ORGANIZATION",
      "createdTime": 1738771074000,
      "lastUpdatedTime": 1738773007000
    }
    ```
    ![profiles](../graphics/Lab2/DevPortal_GET_Entry1.gif)

4. At this step the description of the address book is empty.

### Update Address Book Description

We are going to update address book description via PUT API Call.

2. In the same **Address Book** end point configuration list locate and open **Update specific Address Book by ID**.

    ![profiles](../graphics/Lab2/DevPortal_PUT_ABNavigate.gif)


3. In **Configuration** section fill the following:
    
    >
    > - **orgid** is auto-populated based on your admin user login.
    >  
    > - id: <span style="color: red;"> Paste Address Book Id you copied on step 9 of <strong>Create a New Address Book</strong> part of this mission.</span>
    > 
    >> Make sure you add Address Book Id 2 times respecfully ID fields as shown in the video example below.
    >
    > - id: <span style="color: red;"> Paste Address Book Id you copied on step 9 of <strong>Create a New Address Book</strong> part of this mission.</span><br>
    > 
    > - name: **<span class="attendee-id-container">AddressBook_<span class="attendee-id-placeholder" data-prefix="AddressBook_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**
    >
    > - description: **Testing PUT requests from Developer Portal**<span class="copy-static" data-copy-text="Testing PUT requests from Developer Portal"><span class="copy" title="Click to copy!"></span></span>
    >
    > - parentType: **ORGANIZATION**
    >
    >
    >Example of the expected Response: **200 Response**
    
    ``` JSON
    {
      "organizationId": "e56f00d4-98d8-4b62-a165-d05a41243d98",
      "id": "115358d7-5c46-4988-9a50-e7f40c3b7daf",
      "version": 5,
      "name": "AddressBook_140",
      "description": "Testing PUT requests from Developer Portal",
      "parentType": "ORGANIZATION",
      "createdTime": 1738771074000,
      "lastUpdatedTime": 1738775594832
    }
    ```

5. Switch to [Webex Control Hub](https://admin.webex.com){:target="\_blank"}. Open the configuration page of your **<span class="attendee-id-container">AddressBook_<span class="attendee-id-placeholder" data-prefix="AddressBook_">Your_Attendee_ID</span><span class="copy" title="Click to copy!"></span></span>**

6. Either re-enter the page by switching to any other configuration menu and return back to the address book or **refresh** the page.

![profiles](../graphics/Lab2/DevPortal_PUT_ABDescription.gif)



### Use Search API to retrieve data from Analyzer DB.

!!! Note
    When working with Webex Contact Center (Webex CC) GraphQL queries, timestamps are represented in **Epoch time (Unix timestamp)** format. This format counts the number of seconds (or milliseconds) that have elapsed since **January 1, 1970 (UTC)**. </br>
    If you need to convert a regular date/time into Epoch format or vice versa, you can use this online converter: [https://www.epochconverter.com/](https://www.epochconverter.com/){:target="_blank"}</br>
    Ensure that your queries and filters use the correct time format to retrieve accurate results.

1. Switch to **Developer Portal**. From **API REFERENCE** menu locate and select **Data** then expand **Search**.

2. Click on **Search** and then switch to **Try Out** tab

3. Make sure **Authorization** toggle to *Use personal access token* is **ON**
  ![profiles](../graphics/Lab2/DevPortal_SearchAPI1.gif)

4. Click on **Maximize Screen**, clear the text from **GraphQL** query window. Then paste the following query. 


    > Request Body:
    ``` JSON
    {
      #Global CAD Variables: Usage of taskDetails Object to retrieve the Value of Global Variables
      taskDetails(
        # NOTE: from and to are mandatory arguments that take the Epoch timestamp in milliseconds
        from: 1797321600000 #This can be set to Date.now() - (days * 24 * 60 * 60 * 1000) for lookback in days
        to: 1797327030000 #This can be set to Date.now() in millis
        filter: {
          #Filter the type of Task
          and: [
            { channelType: { equals: telephony } } #Telephony calls only
            { origin: { equals: "+14402308306" } } #Customer ANI
            { status: { equals: "ended" } } #Final Disposition
            { direction: { equals: "inbound" } } #Inbound call only
            { isActive: { equals: false } } #Resolved call only
            { owner: { notequals: { id: null } } } #Only calls that had an Owner
          ]
        }
      ) {
        tasks {
          id #TaskId-SessionId-CallId      
          status #Status
          totalDuration #CallTime
          origin #ANI
          destination #DNIS
          lastAgent {
            #Agent
            id
            name
          }
          stringGlobalVariables(name: "Global_Language") {
            #GlobalCADVariable
            name
            value
          }
        }
      }
    } 
    ```

    !!! Note
        Current query is configured to search calls with following details from Analyzer database:

        1. Time range set to 30 minutes: From **Tuesday, December 15, 2026 09:00:00 AM** to **09:30:00 AM UTC**.

        2. Telephony inbound calls only.

        3. Calls only from **+14402308306**.

        4. Ended calls only.

        5. Calls that were assigned to an owner (agent).

     > 
    > Example of the expected response: **200 Response**
    ``` JSON
    {
        "data": {
            "taskDetails": {
                "tasks": [
                    {
                        "id": "34e12bbc-4888-474e-b6c8-b0afbe8d442f",
                        "status": "ended",
                        "totalDuration": 209402,
                        "origin": "+31204854646",
                        "destination": "+441256231731",
                        "lastAgent": {
                            "id": "b9b45479-756f-4c55-8663-8ae7800a9a18",
                            "name": "Agent140 Lab"
                        },
                        "stringGlobalVariables": {
                            "name": "Global_Language",
                            "value": "en-AU"
                        }
                    }
                ]
            }
        }
    }
    ```
   
    !!! Note 
        Output of the query is configured to represent the following information

        1. Unique ID of the call
        
        2. Status of the call
        
        3. Total duration of the call
        
        4. Origin of the call. Who called.
        
        5. Destination of the call. Entry Point number.
        
        6. Agent, who accepted the call: ID and Name
        
        7. Language selected by the caller. Represented as **Global_Language** variable

    ![profiles](../graphics/Lab2/DevPortal_SearchAPI2.gif)


5. Open JSON Path tool [https://jsonpath.com/](https://jsonpath.com/){:target="\_blank"} to test your **GraphQL** response. Clear the content from **Document** section and from **JSONPath Query** adress line.

6. Switch to **Developer Portal** and copy the response 

7. Switch back to JSON Path tool and paste the response into the **Document** section.
  ![profiles](../graphics/Lab2/DevPortal_SearchAPI3.gif)


8. Test the following paths by pasting them into **JSONPath Query** adress line one by one:

    >
    > `$.data.taskDetails.tasks[0].id`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].id"><span class="copy" title="Click to copy!"></span></span> - Interaction ID of the call.
    >  
    > `$.data.taskDetails.tasks[0].status`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].status"><span class="copy" title="Click to copy!"></span></span> - Status of the call.
    > 
    > `$.data.taskDetails.tasks[0].totalDuration`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].totalDuration"><span class="copy" title="Click to copy!"></span></span> - Total Duration of the call.
    > 
    > `$.data.taskDetails.tasks[0].destination`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].destination"><span class="copy" title="Click to copy!"></span></span> - Call destination. This is the number essigned to Entry Point.
    > 
    > `$.data.taskDetails.tasks[0].lastAgent.id`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].lastAgent.id"><span class="copy" title="Click to copy!"></span></span> - Agent ID who accepted the call.
    > 
    > `$.data.taskDetails.tasks[0].lastAgent.name`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].lastAgent.name"><span class="copy" title="Click to copy!"></span></span> - Agent name who accepted the call.
    > 
    > `$.data.taskDetails.tasks[0].stringGlobalVariables.name`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].stringGlobalVariables.name"><span     class="copy" title="Click to copy!"></span></span> - Language Global Variable that was used in the flow.
    > 
    > `$.data.taskDetails.tasks[0].stringGlobalVariables.value`<span class="copy-static" data-copy-text="$.data.taskDetails.tasks[0].stringGlobalVariables.value"><span class="copy" title="Click to copy!"></span></span> - Language selected by a caller.
    > 
    
![profiles](../graphics/Lab2/DevPortal_SearchAPI4.gif)


<p style="text-align:center"><strong>Congratulations, you have succesfully completed Introduction to Developer Portal mission! 🎉🎉 </strong></p>
