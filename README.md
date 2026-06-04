# Azure Terraform Provisioning Agent

An intelligent agent for CenturyLink Azure landing zone Terraform automation, designed to streamline infrastructure-as-code operations across Azure subscriptions and resource groups.

> **New!** The agent now supports **Detailed Design Documents** in DOCX format. Convert your design docs to JSON and let the agent implement Terraform automatically. See [Using Design Documents](#-using-design-documents) below.

## Overview

The Azure Terraform Provisioning Agent is a specialized automation tool that:

- **Gathers requirements** from users in natural language
- **Validates prerequisites** including Azure CLI authentication and subscription access
- **Discovers resources** including subscriptions, resource groups, and existing infrastructure
- **Routes changes intelligently** between core infrastructure and workload repositories
- **Implements Terraform code** following CenturyLink conventions and best practices
- **Validates implementations** using `terraform fmt` and `terraform validate`
- **Converts design documents** from DOCX to structured JSON for Terraform automation
- **Guides teams** through a proven 20-step workflow

## Key Features

✅ **Environment Support**
- Azure Commercial Cloud
- Azure Government Cloud

✅ **Smart Routing**
- Routes core infrastructure (management groups, resource groups, vnets, subnets) to `tf-core-it-infra--azure-coreit-infra`
- Routes workload-specific resources to `tf-landingzones-infra--azure-workloads-infra`
- Uses modules from `tf-modules--azure-tf-modules`

✅ **Infrastructure Types**
- Management group creation
- Resource group creation
- Virtual network (vnet) creation
- Subnet creation with automatic IP address allocation
- Workload resource provisioning (compute, databases, storage, etc.)

✅ **Validation & Compliance**
- Environment-aware validation (Commercial vs Government)
- Subscription and resource group discovery
- IP address space management from centralized IPADDR files
- Enforces Terraform-only provisioning (no CLI or Portal changes)

## Getting Started

## Getting Started

### 📋 Installation for Team Members

**New to the agent?** Follow the complete [INSTALLATION.md](INSTALLATION.md) guide for:

- ✅ Prerequisites checklist (Azure CLI, Terraform, Git, VS Code)
- ✅ Step-by-step installation walkthrough
- ✅ VS Code Copilot integration
- ✅ Testing and verification
- ✅ Troubleshooting common issues

**Quick Verification** (2 minutes):
```bash
# Verify prerequisites
az --version && terraform --version && git --version

# Test agent
node docx-to-json-converter.js  # Should show usage help

# Install dependencies (if needed)
npm install
```

### Prerequisites

1. **Azure CLI**: Install [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)
   ```bash
   az --version  # Verify installation
   az login      # Authenticate
   ```

2. **Terraform**: Install [Terraform](https://www.terraform.io/downloads.html)
   ```bash
   terraform version  # Verify installation
   ```

3. **Git Access**: Ensure you have access to CenturyLink repositories:
   - `tf-core-it-infra--azure-coreit-infra`
   - `tf-landingzones-infra--azure-workloads-infra`
   - `tf-modules--azure-tf-modules`

4. **GitHub Account**: With appropriate permissions for repository cloning and branching

5. **VS Code Copilot**: 
   - Install GitHub Copilot extension
   - Sign in with your GitHub account

### Quick Start

1. **Read the Agent Specification**
   ```bash
   cat azure-terraform-provisioning.agent.md
   ```

2. **Invoke the Agent in VS Code Copilot**
   - Press `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Shift+I` (Mac)
   - Use a prompt from [PROMPTS.md](PROMPTS.md)
   - Follow the 20-step guided workflow

3. **Follow the Workflow**
   The agent will guide you through:
   - Confirm requirements
   - Validate access
   - Discover existing resources
   - Create appropriate git branches
   - Implement Terraform code
   - Run validation checks

See [INSTALLATION.md](INSTALLATION.md) for complete setup details.

## Agent Specification

The agent is defined in `azure-terraform-provisioning.agent.md` with comprehensive details on:

- **Constraints**: What the agent will and won't do
- **Conversation Flow**: 20-step guided workflow
- **Resource Discovery**: How to list and select target resources
- **Naming Conventions**: Folder and file naming patterns
- **IP Address Management**: Automatic CIDR block allocation
- **Repository Workflow**: How changes are organized and validated
- **Output Format**: What you can expect at each checkpoint

## 📄 Using Design Documents

The agent can now extract infrastructure requirements from **Detailed Design Documents** in DOCX format and automatically implement Terraform code.

### Workflow

#### Step 1: Convert DOCX to JSON

```bash
node docx-to-json-converter.js your-design-document.docx
# Creates: your-design-document.json
```

The converter extracts:
- ✅ Application details (name, acronym, domain)
- ✅ Environment (prod/non-prod, Commercial/Government)
- ✅ Azure resources (subscription, resource group, location)
- ✅ Networking (VNet, subnets, address spaces)
- ✅ Infrastructure types and resources
- ✅ Suggested git branch naming

See [DOCX-CONVERTER.md](DOCX-CONVERTER.md) for complete guide.

#### Step 2: Review & Complete JSON

Open the generated JSON and:
1. Verify all extracted values
2. Fill in any missing fields (marked with empty strings)
3. Correct any misidentified information
4. Save the file

**Example of extracted JSON:**
```json
{
  "metadata": {
    "documentName": "MyProject_Design.docx",
    "environment": "Azure Commercial",
    "date": "2026-06-04"
  },
  "azure": {
    "environment": "prod",
    "subscription": { "name": "Production" },
    "resourceGroup": { "name": "rg-myapp-prod-01" }
  },
  "application": {
    "acronym": "MYAPP",
    "name": "My Application"
  },
  "infrastructure": {
    "type": "compute",
    "description": "Web application servers"
  }
}
```

#### Step 3: Use with Agent

Share the JSON content with the agent:

```
Here's my infrastructure design in JSON format:

[paste the entire JSON content]

Can you help me implement this in Terraform?
```

The agent will:
- Parse the design document
- Create appropriate Terraform files
- Route to the correct repository
- Follow CenturyLink naming conventions
- Validate the implementation

### Example: Converting a Design Document

```bash
# 1. Convert design document
node docx-to-json-converter.js NSTS-FWBM_Design.docx
# Output: NSTS-FWBM_Design.json

# 2. Edit JSON to complete missing fields
# (Open in your editor, fill in required fields)

# 3. In VS Code Copilot Chat, paste JSON and ask:
# "Please implement this infrastructure design in Terraform"
```

See [PROMPTS.md](PROMPTS.md#scenario-4-using-design-documents) for detailed examples.

## Routing Logic

### To `tf-core-it-infra--azure-coreit-infra`
- Management group creation
- New resource group creation
- Subnet creation
- VNet creation

### To `tf-landingzones-infra--azure-workloads-infra`
- All other resource types:
  - Compute (VMs, VMSS, App Service)
  - Networking (NSGs, Load Balancers)
  - Databases (SQL, CosmosDB)
  - Storage (Storage Accounts, Blobs)
  - Analytics (Data Lake, Synapse)
  - And more...

## Naming Conventions

### Resource Groups
- Format: `rg-{service-domain}-{env}-{number}`
- Example: `rg-core-networking-prd-01`, `rg-analytics-np-01`

### Folders
- Pattern: `{subscription}/prod|non-prod/{service-domain}/{workload}/{resource-group}`
- Example: `root/prod/core/myapp/rg-myapp-prd-01`

### Terraform Files
- Pattern: `azure-rg-{appacronym}-{env}-{number}.tf`
- Example: `azure-rg-myapp-prd-01.tf`, `azure-rg-analytics-np-01.tf`

## IP Address Management

The agent automatically allocates IP address space for subnets using centralized IPADDR files:

- **Production**: `root-lz/core-shared/network/IPADDR-production.md`
- **Non-Production**: `root-lz/core-shared/network/IPADDR-nonproduction.md`

Default subnet prefix: `/28` (16 IP addresses)

Allocation is service-domain aware and tracks available ranges to prevent overlaps.

## Validation Commands

The agent will run safe validation steps:

```bash
terraform fmt     # Format Terraform files
terraform validate # Validate Terraform syntax
```

**Not** run without explicit user request:
- `terraform plan`
- `terraform apply`
- `az` commands that modify infrastructure

## 💡 Common Prompts

Use these copy-paste prompts to get started with the agent:

### Create a Resource Group

```
I want to create a new resource group in Azure Commercial.

Details:
- Application Name: MyApp
- Environment: Production
- Location: East US

Can you guide me through the process?
```

### Create a Subnet

```
I need to add a subnet for my application.

Details:
- Subnet Name: app-subnet-prod-01
- VNet: core-vnet-prod
- App Acronym: MYAPP
- Environment: Production
- Let the agent allocate the CIDR block

Can you create the subnet and allocate IP space?
```

### Provision Workload Resources

```
I need to create VMs for my application.

Details:
- Environment: Non-Production
- Application: WebApp
- Acronym: WEBAPP
- Resource Type: Virtual Machines (2x Standard_B2s)
- Location: East US

Please create the Terraform code.
```

### Use a Design Document

```
I have a design document for my infrastructure project.

Here's my design in JSON:
[paste your JSON design document]

Can you implement this in Terraform?
```

**See [PROMPTS.md](PROMPTS.md) for more examples and variations.**

## 📚 Documentation & Guides

| Guide | Purpose |
|-------|---------|
| [INSTALLATION.md](INSTALLATION.md) | Complete setup guide for team members |
| [PROMPTS.md](PROMPTS.md) | Common scenarios and copy-paste prompts |
| [DOCX-CONVERTER.md](DOCX-CONVERTER.md) | DOCX to JSON conversion guide |
| [azure-terraform-provisioning.agent.md](azure-terraform-provisioning.agent.md) | Complete agent specification |
| [azure-terraform-agent-spec.md](azure-terraform-agent-spec.md) | Agent configuration reference |

## Folder Structure

```
azure-tf-agent/
├── README.md                                    # This file
├── INSTALLATION.md                              # Team setup guide (NEW)
├── PROMPTS.md                                   # Common prompts (NEW)
├── DOCX-CONVERTER.md                            # DOCX converter guide (NEW)
├── docx-to-json-converter.js                    # DOCX→JSON tool (NEW)
├── LICENSE                                       # MIT License
├── .gitignore                                    # Git ignore rules
├── CONTRIBUTING.md                               # Contribution guidelines
├── package.json                                  # Node.js dependencies
├── azure-terraform-provisioning.agent.md        # Agent specification
├── azure-terraform-agent-spec.md                # Agent configuration spec
└── docs/
    ├── workflow.md                               # Detailed workflow guide
    ├── routing-logic.md                          # Repository routing rules
    ├── naming-conventions.md                     # Naming patterns
    └── examples/
        ├── new-resource-group.md                 # Example: Create RG
        ├── new-subnet.md                         # Example: Create subnet
        └── new-workload.md                       # Example: Create workload
```

## Common Issues & Troubleshooting

### Installation & Setup Issues

**Problem**: "Azure CLI not found"  
**Solution**: Follow [INSTALLATION.md - Azure CLI section](INSTALLATION.md#step-1-verify-prerequisites)

**Problem**: "Copilot extension not installed"  
**Solution**: Open VS Code Extensions (`Ctrl+Shift+X`), search "GitHub Copilot", click Install

**Problem**: "npm install fails"  
**Solution**: See [INSTALLATION.md - npm install section](INSTALLATION.md#issue-npm-install-fails)

### Agent Usage Issues

**Problem**: "Agent not responding to prompts"  
**Solution**: 
1. Ensure Copilot Chat is open (`Ctrl+Shift+I`)
2. Use a prompt from [PROMPTS.md](PROMPTS.md)
3. Verify agent file path is correct
4. Restart VS Code

**Problem**: "Missing required information"  
**Solution**: Agent will prompt for missing details. Provide:
- Environment type (Azure Commercial or Government)
- Subscription ID or resource group name
- Application acronym
- Resource location

**Problem**: "Terraform validation fails"  
**Solution**:
1. Review the validation error message
2. Check for missing variables or incorrect references
3. Ask agent to explain the error
4. Use `terraform fmt` to fix formatting

### DOCX Conversion Issues

**Problem**: "Fields not extracted correctly from DOCX"  
**Solution**: 
- The converter uses keyword matching
- Ensure your DOCX has clear section headers
- Manually edit the JSON output to correct values
- See [DOCX-CONVERTER.md - Tips for Best Results](DOCX-CONVERTER.md#tips-for-best-results)

**Problem**: "Invalid JSON output from converter"  
**Solution**: 
1. Open the generated JSON in a JSON editor
2. Check for syntax errors (missing commas, quotes)
3. Use [JSONLint.com](https://jsonlint.com) to validate
4. Manually fix formatting and save

### Repository Access Issues

**Problem**: "Cannot create branch or access repo"  
**Solution**: 
1. Verify GitHub credentials: `git config user.name`
2. Test GitHub access: `ssh -T git@github.com`
3. Check repository permissions with your team lead
4. Ensure you have write access to the repository

**For more troubleshooting**, see the complete [INSTALLATION.md](INSTALLATION.md) guide.

## Contribution Guidelines

See [CONTRIBUTING.md](CONTRIBUTING.md) for details on:
- Reporting issues
- Suggesting improvements
- Submitting updates to agent logic
- Testing changes

## Team Deployment Checklist

For rolling out the agent to your team:

### Pre-Deployment
- [ ] All team members have prerequisites installed (Azure CLI, Terraform, Git)
- [ ] Team members have GitHub Copilot extension in VS Code
- [ ] GitHub repository access verified for all team members
- [ ] Documentation reviewed: README.md, INSTALLATION.md, PROMPTS.md

### Deployment
- [ ] Clone/share agent repository with team
- [ ] Run `npm install` to set up dependencies
- [ ] Verify DOCX converter: `node docx-to-json-converter.js`
- [ ] Test agent with sample prompt from PROMPTS.md

### Team Training
- [ ] Share INSTALLATION.md with team members
- [ ] Demo the agent with a simple resource group creation
- [ ] Review PROMPTS.md for common scenarios
- [ ] Discuss team naming conventions and best practices

### Post-Deployment
- [ ] Create support channel (Slack/Teams) for questions
- [ ] Share links to documentation
- [ ] Schedule follow-up training if needed
- [ ] Gather feedback for improvements

---

## Support & Feedback

### Built-in Help

Get help directly in the agent:

```bash
# DOCX converter help
node docx-to-json-converter.js

# View documentation
cat INSTALLATION.md      # Setup guide
cat PROMPTS.md           # Common prompts
cat DOCX-CONVERTER.md    # Conversion guide
```

### Documentation Resources

| Document | Use Case |
|----------|----------|
| [README.md](README.md) | Overview and features |
| [INSTALLATION.md](INSTALLATION.md) | Team member setup |
| [PROMPTS.md](PROMPTS.md) | Common scenarios & examples |
| [DOCX-CONVERTER.md](DOCX-CONVERTER.md) | DOCX to JSON conversion |
| [azure-terraform-provisioning.agent.md](azure-terraform-provisioning.agent.md) | Complete agent specification |

### Getting Help

**Installation Issues**  
→ See [INSTALLATION.md](INSTALLATION.md) troubleshooting section

**How to Use the Agent**  
→ See [PROMPTS.md](PROMPTS.md) for common scenarios

**DOCX Conversion Problems**  
→ See [DOCX-CONVERTER.md](DOCX-CONVERTER.md) troubleshooting

**General Questions**  
→ Contact the Azure Infrastructure Team

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## Related Repositories

- [tf-core-it-infra--azure-coreit-infra](https://github.com/CenturyLink/tf-core-it-infra--azure-coreit-infra) - Core infrastructure
- [tf-landingzones-infra--azure-workloads-infra](https://github.com/CenturyLink/tf-landingzones-infra--azure-workloads-infra) - Workload infrastructure
- [tf-modules--azure-tf-modules](https://github.com/CenturyLink/tf-modules--azure-tf-modules) - Terraform modules
- [GCP Terraform Agent](https://github.com/CenturyLink/gcp-terraform-agent) - Equivalent for GCP

---

**Last Updated**: May 2026
**Agent Version**: 1.0
