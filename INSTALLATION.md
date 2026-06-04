# Installation Guide for Team Members

## Quick Start (5 minutes)

This guide walks you through installing and activating the **Azure Terraform Provisioning Agent** in your VS Code environment with Copilot integration.

### Prerequisites Checklist

Before installing the agent, ensure you have:

- ✅ **Azure CLI** - [Install](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)
  ```bash
  az --version  # Should show version 2.40+
  az login      # Authenticate with your Azure account
  ```

- ✅ **Terraform** - [Install](https://www.terraform.io/downloads)
  ```bash
  terraform version  # Should show 1.0+
  ```

- ✅ **Git** - [Install](https://git-scm.com/download)
  ```bash
  git --version  # Should show 2.30+
  git config user.name "Your Name"
  git config user.email "your.email@company.com"
  ```

- ✅ **GitHub Access** - Ensure you have access to:
  - `CenturyLink/tf-core-it-infra--azure-coreit-infra`
  - `CenturyLink/tf-landingzones-infra--azure-workloads-infra`
  - `CenturyLink/tf-modules--azure-tf-modules`

- ✅ **VS Code** with **GitHub Copilot** extension
  - Install Copilot extension: [Instructions](https://github.com/features/copilot/getting-started)
  - Sign in with your GitHub account

---

## Installation Steps

### Step 1: Verify Prerequisites

Run this verification script to check all dependencies:

```bash
# Check Azure CLI
az --version
az login
az account show  # Verify you're authenticated

# Check Terraform
terraform --version

# Check Git
git --version
git config user.name
git config user.email

# Check GitHub Copilot (in VS Code)
# Press Ctrl+Shift+P (Cmd+Shift+P on Mac)
# Type "Copilot: Sign In" and verify you're authenticated
```

**Expected Output**: All commands show current versions without errors

---

### Step 2: Clone or Locate Agent Repository

#### Option A: Clone from GitHub (Recommended)

```bash
# Clone the agent repository
git clone https://github.com/CenturyLink/azure-terraform-agent.git
cd azure-terraform-agent

# Install Node.js dependencies
npm install
```

#### Option B: Use Existing Local Copy

```bash
# Navigate to your local copy
cd /path/to/azure-terraform-agent

# Install/verify dependencies
npm install
```

---

### Step 3: Verify Agent Installation

Test that the agent is ready:

```bash
# Check DOCX converter works
node docx-to-json-converter.js
# Should show usage information without errors

# Verify npm scripts
npm run  # Lists all available scripts
# Should include: convert-docx
```

---

### Step 4: Activate in VS Code

#### Method 1: Using VS Code Copilot Chat (Easiest)

1. **Open VS Code**
2. **Open Copilot Chat Panel**
   - Windows/Linux: `Ctrl+Shift+I` or Click Copilot icon
   - Mac: `Cmd+Shift+I`

3. **Reference the Agent**
   - Type `@azure-terraform` or copy-paste from PROMPTS.md
   - The agent will be loaded in the conversation

4. **Start Using**
   - Describe your infrastructure need
   - Follow the 20-step guided workflow

#### Method 2: Command Palette

1. **Open Command Palette**
   - Windows/Linux: `Ctrl+Shift+P`
   - Mac: `Cmd+Shift+P`

2. **Search for Agent**
   - Type: `Copilot: Load Custom Agent`
   - Select: `azure-terraform-provisioning.agent.md`
   - Or: Browse to `azure-terraform-provisioning.agent.md`

---

### Step 5: Test the Agent

Send this test prompt to verify everything works:

```
I want to create a new resource group for testing. 
My environment is Azure Commercial.
I need help gathering requirements.
```

**Expected Response:**
- Agent asks about target environment
- Prompts for infrastructure type
- Guides through subscription and resource group details
- Follows the 20-step conversation flow

---

## Using the DOCX Converter

If you have a **Detailed Design Document (DOCX)**, the agent can read it:

### Step 1: Convert Your DOCX to JSON

```bash
node docx-to-json-converter.js your-design-document.docx
# Creates: your-design-document.json
```

### Step 2: Review & Complete JSON

Open the generated JSON file and:
1. Verify extracted values
2. Fill in any empty fields (marked with `""`)
3. Save the file

### Step 3: Use with Agent

Share the JSON content with the agent:

```
Here's my infrastructure design in JSON format:
[paste the entire JSON content]

Can you help me implement this in Terraform?
```

The agent will:
- Parse the JSON structure
- Create appropriate Terraform files
- Route to the correct repository
- Follow naming conventions

---

## Common Setup Issues & Troubleshooting

### Issue: "Azure CLI not found"

**Solution:**
```bash
# Install Azure CLI
# Windows: https://aka.ms/installazurecliwindows
# Mac: brew install azure-cli
# Linux: curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Verify
az --version
```

### Issue: "Not authenticated with Azure"

**Solution:**
```bash
az login
# Browser opens for authentication
# Select your subscription if prompted
# Verify: az account show
```

### Issue: "Copilot extension not installed"

**Solution:**
1. Open VS Code Extensions (`Ctrl+Shift+X`)
2. Search for "GitHub Copilot"
3. Click "Install"
4. Reload VS Code

### Issue: "Agent not found in Copilot Chat"

**Solution:**
1. Ensure agent repository is cloned locally
2. Ensure VS Code workspace includes the agent folder
3. Try referencing by full path: `@/path/to/azure-terraform-provisioning.agent.md`
4. Restart VS Code

### Issue: "npm install fails"

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Install Node.js v18 or later
node --version  # Should be v18+

# Retry install
npm install

# If still failing, check for specific error:
npm install --verbose
```

### Issue: "Git branches failing"

**Solution:**
```bash
# Verify Git configuration
git config user.name
git config user.email

# If not set, configure:
git config --global user.name "Your Name"
git config --global user.email "your.email@company.com"

# Verify GitHub access
ssh -T git@github.com
# Should show: "Hi username! You've successfully authenticated..."
```

---

## Verification Checklist

Before using the agent, verify these:

- [ ] Azure CLI installed and authenticated (`az login`)
- [ ] Terraform installed (`terraform --version`)
- [ ] Git configured (`git config user.name`)
- [ ] GitHub Copilot extension installed in VS Code
- [ ] Agent repository cloned locally
- [ ] `npm install` completed without errors
- [ ] `node docx-to-json-converter.js` works
- [ ] Can open Copilot Chat in VS Code
- [ ] GitHub account has access to CenturyLink repositories

---

## First Time Using the Agent

### Recommended First Task: Simple Resource Group

Start with a straightforward task to learn the workflow:

1. **Open Copilot Chat** in VS Code
2. **Send this prompt**:
   ```
   I want to create a resource group in Azure Commercial environment.
   My application is for testing purposes.
   Can you guide me through the process?
   ```

3. **Follow the Agent's Guidance**:
   - Answer questions about environment
   - Provide subscription ID
   - Confirm naming conventions
   - Review generated Terraform files
   - Validate with terraform fmt and validate

4. **Review Output**:
   - Agent summarizes files created
   - Shows git branch name
   - Lists next manual steps

---

## Team Deployment Checklist

For rolling out to your team:

- [ ] **Install Prerequisites** - Ensure all team members have Azure CLI, Terraform, Git, VS Code
- [ ] **Share Documentation** - Distribute README.md and INSTALLATION.md
- [ ] **Setup Repositories** - Verify access to CenturyLink repositories
- [ ] **Configure Copilot** - Ensure Copilot extension is installed
- [ ] **Test Locally** - Verify installation with test prompt
- [ ] **Create Shared Workspace** - Set up shared VS Code workspace with agent
- [ ] **Schedule Training** - Optional: Demo session for team
- [ ] **Create Support Channel** - Slack/Teams channel for questions

---

## Advanced: Custom Agent Setup

If you need to customize the agent for your team:

### Modify Agent Behavior

Edit `azure-terraform-provisioning.agent.md`:
- Change naming conventions if needed
- Adjust routing logic for your repos
- Add team-specific constraints

### Extend Capabilities

Edit `docx-to-json-converter.js`:
- Customize DOCX parsing logic
- Add additional field extraction
- Modify JSON schema for your needs

### Create Team Template

Create a custom `TEAM_PROMPTS.md` with:
- Your organization's standard prompts
- Common scenarios and examples
- Team-specific best practices

---

## Support & Help

### Built-in Help

```bash
# Get DOCX converter help
node docx-to-json-converter.js

# View agent specification
cat azure-terraform-provisioning.agent.md

# Check conversion guide
cat DOCX-CONVERTER.md
```

### Documentation

- **README.md** - Overview and features
- **DOCX-CONVERTER.md** - DOCX to JSON conversion guide
- **PROMPTS.md** - Common prompt examples
- **azure-terraform-provisioning.agent.md** - Complete agent spec

### Getting Help

1. **Check Troubleshooting** above (most issues covered)
2. **Review example prompts** in PROMPTS.md
3. **Test with simple task** before complex scenarios
4. **Contact infrastructure team** for access issues

---

## Next Steps

1. ✅ Complete prerequisites verification
2. ✅ Install agent and verify installation
3. ✅ Test with example prompt from PROMPTS.md
4. 📖 Read PROMPTS.md for common scenarios
5. 🚀 Start with your first infrastructure task

---

**Version**: 1.0  
**Last Updated**: June 2026  
**Agent Version**: 1.0

For questions or issues, contact the Azure Infrastructure Team.
