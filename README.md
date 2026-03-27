# Lead Generation Automation System

This project is a comprehensive Lead Generation Automation System that leverages **n8n** for workflow automation, **Google Sheets** for centralized tracking, **SMTP** for real-time alerting, and **Python (Pandas, Seaborn)** for data analysis and insight generation.

## Overview of Components

1.  **n8n Workflow**: Automates lead capture via Webhooks.
2.  **Google Sheets Integration**: Automatically appends new leads to a centralized tracker.
3.  **SMTP Alerts**: Triggers real-time email notifications to the sales team upon a new lead.
4.  **Python Analysis Script**: Processes generated leads to identify patterns, conversion rates, and visualizations.

## Prerequisites

-   [Docker](https://www.docker.com/) and Docker Compose installed on your system.
-   Python 3.8+ installed on your system.
-   A Google account (for Google Sheets API access).
-   An SMTP account (e.g., Gmail with App Passwords, SendGrid, etc.).

## 1. Setting up n8n

1.  Open your terminal and navigate to this project directory:
    ```bash
    cd "Lead Generation Automation System"
    ```
2.  Start the n8n service using Docker Compose:
    ```bash
    docker-compose up -d
    ```
3.  Open your browser and go to `http://localhost:5678`.
4.  Create your an owner account in the n8n UI when prompted.

## 2. Importing the Workflow

1.  In the n8n UI, navigate to **Workflows** and click **Add Workflow**.
2.  In the top right corner, click the menu (...) and select **Import from File**.
3.  Select the `n8n_lead_workflow.json` file provided in this repository.
4.  The workflow nodes (Webhook, Google Sheets, Send Email) will appear.

## 3. Configuring Credentials

### Google Sheets
1.  Double-click the **Google Sheets** node.
2.  In `Credential to connect with`, select **Create New Credential**.
3.  Follow the n8n instructions to connect using OAuth2.
4.  Create a new Google Sheet inside your Google Drive. Note the `Sheet ID` from the URL (e.g., in `https://docs.google.com/spreadsheets/d/abc123xyz/edit`, the ID is `abc123xyz`).
5.  Paste this ID into the **Document ID** field in the Google Sheets node.

### SMTP Email
1.  Double-click the **Send Email** node.
2.  Create a new SMTP credential. Enter your host, port, username, and password.
3.  Update the `From Email` and `To Email` fields in the node properties.

Once all credentials are set, click the **Active** toggle in the top right to enable the workflow. Note the Webhook URL (Test or Production) from the Webhook node, which you can use to POST JSON data (keys: `name`, `email`, `company`) to trigger the workflow.

## 4. Running the Data Analysis Script

The included Python script (`analyze_leads.py`) analyzes the captured lead data. If a `leads.csv` file doesn't exist, it will automatically generate a robust sample dataset for demonstration purposes.

1.  Open your terminal and install the required Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```
2.  Run the analysis script:
    ```bash
    python analyze_leads.py
    ```
3.  The script will output insights to the console (e.g., Total Leads, Conversion Rates by Source, Average Lead Score) and generate PNG files (`lead_source_distribution.png`, `lead_status_by_source.png`) containing visual plots.
