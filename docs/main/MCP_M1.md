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
- Your Webex user has access to the target Webex Contact Center organization.
- The organization administrator has enabled the Contact Center MCP server and the needed tools in Webex Agentic Platform or Control Hub Agentic Apps settings.
- You can sign in to the Webex developer portal and generate a WCIT token.

## Configure the Contact Center MCP server

1. Open the [Contact Center MCP Server setup guide](https://developer.webex.com/mcp/docs/contact-center-mcp-server). Review the server capabilities, organization prerequisites, and access requirements.
2. Open the [Webex Agentic Token page](https://developer.webex.com/agentic-token) and sign in.
3. Generate and copy a WCIT token. Treat it as a secret: do not paste it into a shared document, screenshot, or source control.
4. Open or create Codex's configuration file: `~/.codex/config.toml`.
   - On Windows, `~` refers to your user profile directory (for example, `%USERPROFILE%\.codex\config.toml`).
   - On macOS or Linux, it refers to the home directory's `.codex/config.toml`.
5. Add this server entry, replacing `YOUR_TOKEN` with the WCIT token you generated:

```toml
[mcp_servers.wxcc]
enabled = true
url = "https://agentic-server-platform.produs1.ciscoccservice.com/mcp/webex-contactcenter"
http_headers = {"Authorization" = "Bearer YOUR_TOKEN"}
```

If the file already contains other settings, add this block without deleting them. Keep the token private.

6. Save the file and restart Codex so it loads the MCP server configuration.

## Verify the connection

In a new Codex conversation, enter:

> use wxcc mcp server. List all the available tools.

The setup is successful when Codex responds with tools provided by the `wxcc` server. The server documentation currently groups tools across flow management, activity discovery and choices, Contact Center configuration, real-time subscriptions, customer context, and historical analytics.

If Codex cannot list tools, check that the server block is valid TOML, the URL is exact, the token is current and copied without extra characters, and the organization administrator has enabled MCP access. Restart Codex after correcting the configuration. If a tool later asks for additional authorization, review and approve the requested scope only if it matches the task and your organization's policy.

## Completion

You have connected Codex to the Webex Contact Center MCP server and confirmed tool discovery. Continue to Mission 2 to search and navigate Contact Center flows.
