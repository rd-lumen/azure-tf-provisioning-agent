# Common Prompts & Examples

This guide provides copy-paste prompts for common scenarios. Use these to start conversations with the Azure Terraform Provisioning Agent.

---

## Quick Reference

| Scenario | Prompt | Expected Flow |
|----------|--------|--------|
| New Resource Group | See: **Resource Group** section | 5-7 steps |
| Subnet Creation | See: **Subnet** section | 8-10 steps |
| Workload Resources | See: **Workload** section | 10-15 steps |
| From Design Doc | See: **Design Documents** section | 15-20 steps |

---

## Getting Started Prompts

### Prompt 1: Introduce the Agent

Use this to activate the agent in Copilot Chat:

```
I need help provisioning Azure infrastructure using Terraform.
I'm working with CenturyLink repositories for landing zone management.
Can you guide me through the process?
```

**Agent Response:**
- Confirms agent activation
- Asks about environment (Azure Commercial vs Government)
- Begins 20-step workflow

---

### Prompt 2: Verify Agent Capabilities

```
What can you help me with? Can you work with Azure infrastructure,
Terraform, and design documents?
```

**Agent Response:**
- Lists capabilities
- Shows supported resource types
- Confirms routing between repositories

---

## Common Scenario Prompts

### Scenario 1: Create a New Resource Group

#### Simple Version

```
I want to create a new resource group in Azure Commercial.
Application name: MyApp
Environment: Production

Can you guide me through the process?
```

**Agent Will:**
1. Confirm environment (Commercial)
2. Ask for subscription ID
3. Suggest naming convention
4. Route to `tf-core-it-infra--azure-coreit-infra`
5. Create branch and Terraform files
6. Validate and summarize

#### Detailed Version

```
I need to create a production resource group for my team's application.

Details:
- Environment: Azure Commercial Cloud
- Application Name: DataPipeline
- Application Acronym: DTPPL
- Subscription: I'll authenticate with `az login`
- Location: East US
- Service Domain: Analytics

Please guide me through the full process and create the Terraform code.
```

**Agent Will:**
- Verify all details
- Create branch: `branch/YYYYMMDD-JIRAID-dtppl-prod-rg-creation`
- Generate Terraform files
- Implement in core infrastructure repo

---

### Scenario 2: Create a Subnet

#### Simple Version

```
I need to add a subnet for my application's network.

Details:
- Subnet Name: app-subnet-prod-01
- Virtual Network: core-vnet-prod
- CIDR Block: I need help allocating this
- Region: East US

My app acronym is MYAPP and it's for production.
```

**Agent Will:**
1. Identify as subnet creation
2. Route to `tf-core-it-infra--azure-coreit-infra`
3. Fetch IPADDR-production.md
4. Propose available /28 ranges
5. Create Terraform code
6. Add to networking module

#### With Full Context

```
I want to create a production subnet for my financial services application.

Subnet Details:
- Name: finserv-api-subnet
- App Acronym: FNSERV
- Environment: prod
- Location: East US 2
- Region: useast2
- Subscription: Already authenticated with az login
- Resource Group: rg-finserv-prod-01
- VNet: core-vnet-prod
- Address Prefix: Need recommendation from /28 under Finance domain

Additional Requirements:
- Service Endpoint: Microsoft.Sql
- Network Security Group: finserv-nsg

Please create the subnet Terraform code and validate it.
```

**Agent Will:**
- Use IPADDR-production.md for Finance domain
- Suggest available ranges
- Create subnet configuration with NSG
- Add service endpoints
- Validate configuration

---

### Scenario 3: Provision a Workload Resource

#### Compute Example

```
I need to create VMs for my application.

Details:
- Environment: Azure Commercial, Non-Production
- Application: WebApp
- Acronym: WEBAPP
- Resource Type: Virtual Machines (2x Standard_B2s)
- OS: Windows Server 2022
- Location: East US
- Network: Existing VNet and subnet

Can you create the Terraform code for these VMs?
```

**Agent Will:**
1. Identify as workload resource
2. Route to `tf-landingzones-infra--azure-workloads-infra`
3. Search for VM modules
4. Create branch: `branch/YYYYMMDD-JIRAID-webapp-np-vm-provisioning`
5. Generate Terraform files
6. Configure with provided specifications

#### Database Example

```
I need to create a SQL Database for my application.

Details:
- Environment: Production
- Application: OrderSystem
- Acronym: ORDSYS
- Database Engine: Azure SQL Database
- Edition: Standard
- DTUs: 50
- Location: East US

Please create the Terraform code and include:
- Database configuration
- Firewall rules (from subnet)
- Backup retention
- Connection string details
```

**Agent Will:**
- Identify as database resource
- Route to workloads repo
- Find SQL Database modules
- Generate Terraform with specifications
- Include variables for connection strings
- Add firewall configuration

---

### Scenario 4: Using Design Documents

#### Convert DOCX to JSON First

```
I have a detailed design document for my infrastructure project.
The file is: MyProject_Design_Document.docx

Can you:
1. Convert the DOCX to JSON format
2. Review the extracted information
3. Help me complete any missing fields
4. Implement the infrastructure in Terraform
```

**Agent Will:**
1. Guide you to convert DOCX using converter tool
2. Help review JSON output
3. Ask for clarifications on missing fields
4. Implement based on design document

#### Direct JSON Input

```
Here's my infrastructure design in JSON format:

{
  "metadata": {
    "documentName": "MyProject_Design.json",
    "environment": "Azure Commercial",
    "version": "1.0",
    "date": "2026-06-04"
  },
  "infrastructure": {
    "type": "compute",
    "description": "Web application servers",
    "resources": [
      {
        "name": "app-vm-01",
        "type": "Virtual Machine",
        "configuration": {
          "size": "Standard_B2s",
          "os": "Windows Server 2022"
        }
      }
    ]
  },
  "azure": {
    "environment": "prod",
    "subscription": {
      "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
      "name": "Production"
    },
    "resourceGroup": {
      "name": "rg-webapp-prod-01",
      "location": "eastus"
    }
  },
  "application": {
    "acronym": "WEBAPP",
    "name": "Web Application",
    "domain": "web-services"
  }
}

Can you implement this in Terraform? Please:
1. Create the appropriate branch
2. Generate all required Terraform files
3. Follow CenturyLink naming conventions
4. Validate the configuration
```

**Agent Will:**
- Parse the JSON structure
- Create branch and folder structure
- Generate Terraform modules
- Validate configuration
- Provide implementation summary

---

## Advanced Prompts

### Multi-Step Project

```
I'm starting a new project with multiple components:

1. Core Infrastructure:
   - New resource group: rg-myproj-prod
   - New VNet: 10.0.0.0/16
   - 3 subnets for app, data, and management

2. Workload Resources:
   - 2 App Service instances
   - 1 SQL Database
   - 1 Storage Account for backups

3. Security & Monitoring:
   - Key Vault for secrets
   - App Insights for monitoring
   - Network Security Groups

Environment: Production (Azure Commercial)
Acronym: MYPROJ

Can you help me implement this step by step?
```

**Agent Will:**
- Break down into phases
- Create core infrastructure first
- Then implement workload resources
- Add security and monitoring
- Create multiple branches as needed

### Existing Architecture Update

```
I need to add a new component to our existing infrastructure.

Current State:
- Subscription: ProductionEast (authenticated)
- Resource Group: rg-core-np-01
- VNet: core-vnet-prod
- Existing subnets for web and data layers

New Requirement:
- Add cache layer (Azure Cache for Redis)
- New subnet for cache: 10.0.3.0/28
- Configure network access from web subnet

Can you create the Terraform code for the cache layer and subnet?
```

**Agent Will:**
- Verify existing setup
- Create new subnet in appropriate module
- Generate Cache for Redis module
- Add network rules
- Validate against existing infrastructure

---

## Troubleshooting Prompts

### If Agent Seems Stuck

```
I need to restart. Let me provide fresh context:

Environment: [Your environment]
Subscription ID: [Your subscription]
Resource Group: [Your RG]
What I'm trying to create: [Your goal]

Can we start fresh from this context?
```

### If Fields Are Missing

```
I'm not sure about some required information. 
Here's what I know:

What I know:
- Environment: Production
- Application: MyApp
- Subscription: [ID]

What I'm missing:
- Exact resource group name
- Naming convention for this team
- Which repository to use

Can you help me find or clarify these?
```

### If Validation Fails

```
The Terraform validation is failing with this error:

[paste error message]

Can you:
1. Explain what went wrong
2. Show me the fix
3. Help me validate the corrected version
```

---

## Copy-Paste Template

Use this template for your own prompts:

```
I want to create [RESOURCE TYPE] in Azure [ENVIRONMENT].

Project Details:
- Application Name: [Name]
- Acronym: [ACRONYM]
- Environment: [prod/non-prod]
- Location: [Azure region]

Resource Specifications:
- Type: [Type]
- Configuration: [Details]
- Dependencies: [Other resources]

Subscription: [Will authenticate / ID: xxx]
Resource Group: [Name]

Please help me:
1. [Task 1]
2. [Task 2]
3. [Task 3]

Follow CenturyLink conventions and create appropriate Terraform files.
```

---

## Expected Agent Responses

### For Resource Group Prompt

The agent will:
1. Confirm environment type ✓
2. Ask for subscription ✓
3. Suggest naming ✓
4. Confirm location ✓
5. Propose branch name ✓
6. Create Terraform files ✓
7. Run validation ✓
8. Summarize changes ✓

### For Subnet Prompt

The agent will:
1. Identify as core infrastructure ✓
2. Ask for network details ✓
3. Fetch IPADDR file ✓
4. Propose /28 ranges ✓
5. Confirm address space ✓
6. Create Terraform ✓
7. Add to networking module ✓
8. Validate ✓

### For Workload Prompt

The agent will:
1. Identify resource type ✓
2. Route to workloads repo ✓
3. Ask for configuration ✓
4. Find module patterns ✓
5. Create folder structure ✓
6. Implement Terraform ✓
7. Configure variables ✓
8. Validate ✓

---

## Tips for Best Results

1. **Be Specific**: Include all known details upfront
2. **Use Context**: Reference existing resources when relevant
3. **Provide IDs**: Use subscription IDs, not just names
4. **Clarify Environment**: Always specify prod/non-prod and commercial/government
5. **Ask for Help**: If unsure about naming or conventions, ask
6. **Review Output**: Always validate agent's understanding before proceeding
7. **Save References**: Keep agent responses for documentation

---

## Still Need Help?

- **Installation issues?** → See INSTALLATION.md
- **DOCX conversion?** → See DOCX-CONVERTER.md
- **Agent specification?** → See azure-terraform-provisioning.agent.md
- **Overview?** → See README.md

---

**Version**: 1.0  
**Last Updated**: June 2026

Use these prompts as starting points. Customize them for your specific needs!
