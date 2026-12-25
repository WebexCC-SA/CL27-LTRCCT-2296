---
icon: material/medal
---

# Mission 1: Set Up MCP for Webex Contact Center

## Goal

Connect the preinstalled Codex application on your workstation to the Webex Contact Center Model Context Protocol (MCP) server, then confirm that Codex can discover its tools.

## Why use MCP with Flow Designer?

The MCP server gives an AI client a governed way to interact with Webex Contact Center. For flow developers, this means Codex can search and inspect flows, discover the activities and valid choices available in the organization, create or update flow drafts, and validate flow definitions. These capabilities can reduce repetitive navigation and lookup work, help developers inspect existing configuration before making changes, and speed up draft creation and troubleshooting.

MCP is a connection to Contact Center capabilities, not a replacement for developer review. Check the proposed changes and validation results before using a flow in a production lifecycle. Available operations also depend on organization enablement, user permissions, and the scopes authorized when tools are called.

## Prerequisites

- Codex is installed on the workstation.
- Your Webex user **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>** has access to the target Webex Contact Center organization.
- The organization administrator has enabled the Contact Center MCP server and the needed tools in Webex Agentic Platform or Control Hub Agentic Apps settings.

!!! Note
    The current page contains steps for the shared Webex Contact center tenant we use in this lab. Although configuration steps are common and can be reused, we strongly recommend to use official guidance if you need to configure MCP server on production Webex CC orgs.
    See [Contact Center MCP Server setup guide](https://developer.webex.com/mcp/docs/contact-center-mcp-server){target=_blank} for details.

## Configure the Contact Center MCP server

1. Open the [Webex Developer Portal](https://developer.webex.com){target=_blank} and sign in with **<span class="attendee-id-container">wxcclabs+admin_ID<span class="attendee-id-placeholder" data-prefix="wxcclabs+admin_ID" data-suffix="@gmail.com">Your_Attendee_ID</span>@gmail.com<span class="copy" title="Click to copy!"></span></span>**.

    ![Profiles](../graphics/MCP_Track/MCP_1_setup1.gif)

2. Click on avatar logo in the top right corner and select **Webex Agentic App token**.

3. Click on **Generate now**. On a new pop up window provide the following:

    > Token name: **CL2027**<span class="copy-static" data-copy-text="CL2027"><span class="copy" title="Click to copy!"></span></span>.
    >
    > MCP server: **Webex Contact Center**
    >

4. Copy WCIT token to a text file. ***Treat it as a secret: do not paste it into a shared document, screenshot, or source control.***<br>

    ![Profiles](../graphics/MCP_Track/MCP_1_setup2.gif)

5. On keyboard press **Win+R** or use **File Explorer** to open Codex's configuration file: `%USERPROFILE%\.codex\config.toml`<span class="copy-static" data-copy-text="%USERPROFILE%\.codex\config.toml"><span class="copy" title="Click to copy!"></span></span>. Select either **Notepad++** or **Notepad** if asked to open the file.

    !!! Note
        If you want to reproduce these steps on your private workstation/laptop, whether it's macOS or Linux, use home directory `.codex/config.toml` to access codex configuration file.

6. Add this server entry, replacing `YOUR_TOKEN` with the WCIT token you generated to the bottom of the config.toml file:

    !!! Note
        The file already contains other settings, add this block to the bottom without deleting other configuration. Keep the token private.

    ```toml
    [mcp_servers.wxcc]
    enabled = true
    url = "https://agentic-server-platform.produs1.ciscoccservice.com/mcp/webex-contactcenter"
    http_headers = {"Authorization" = "Bearer YOUR_TOKEN"}
    ```


7. Save the file and restart ChatGPT/Codex application so it loads the MCP server configuration. It is important to exit Codex application completely. Simply closing the window will not work.

    ![Profiles](../graphics/MCP_Track/MCP_1_setup3.gif)

## Verify the Configuration and Connection

1. Open ChatGPT/Codex application click on **Settings** in the bottom left corner, then again **Settings**.

2. Navigate to **Pluggins**. You should see `wxcc` under servers list. Click on gear icon to verify configuration of MCP server. You don't need to change anything in here. 

    ![Profiles](../graphics/MCP_Track/MCP_1_setup4-0.png)

3. Rerurn back to Codex conversation window by clicking on **Back to app** in the top left corner of the application. Enter:

    > use wxcc mcp server. List all the available tools.<span class="copy-static" data-copy-text="use wxcc mcp server. List all the available tools."><span class="copy" title="Click to copy!"></span></span>

    ![Profiles](../graphics/MCP_Track/MCP_1_setup4.gif)

The setup is successful when Codex responds with tools provided by the `wxcc` server. The server documentation currently groups tools across flow management, activity discovery and choices, Contact Center configuration, real-time subscriptions, customer context, and historical analytics.

If Codex cannot list tools, check that the server block is valid TOML, the URL is exact, the token is current and copied without extra characters, and the organization administrator has enabled MCP access. Restart Codex after correcting the configuration. If a tool later asks for additional authorization, review and approve the requested scope only if it matches the task and your organization's policy.

---
<p style="text-align:center"><strong>Congratulations, you have connected Codex to the Webex Contact Center MCP server and confirmed tool discovery. Continue to Mission 2 to search and navigate Contact Center flows. 🎉🎉 </strong></p>

