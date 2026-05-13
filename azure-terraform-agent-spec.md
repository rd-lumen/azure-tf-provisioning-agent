# Azure Terraform Agent Specification

This document defines the configuration specification for the Azure Terraform Provisioning Agent.

## Agent Metadata

```yaml
name: Azure Terraform Provisioning Agent
version: 1.0
type: provisioning-agent
cloud: azure
description: Intelligent agent for Azure landing zone Terraform automation
author: CenturyLink
license: MIT
```

## Agent Configuration

### Tools
- `read`: Read files from repositories
- `edit`: Edit Terraform files
- `search`: Search repositories for patterns
- `execute`: Execute Terraform commands (safe only)

### Capabilities
- **user-invocable**: true (can be called directly by users)
- **disable-model-invocation**: false (can be invoked via model)

### Argument Hint
"Describe the Azure infrastructure to add, the target subscription or resource group, and whether the repo is already cloned locally."

## Supported Environments

### 1. Azure Commercial Cloud
- Standard Azure subscriptions
- Global Azure regions
- Commercial cloud endpoints
- Environment check: Standard Azure Cloud

### 2. Azure Government Cloud
- Government Cloud subscriptions
- US Government regions (USGov, USSec)
- Government cloud endpoints
- Environment check: AzureGovernmentCloud

## Routing Matrix

### Core Infrastructure Repository
**`tf-core-it-infra--azure-coreit-infra`**

Routes to this repository for:
- Management group creation
- Resource group creation
- Virtual Network (vnet) creation
- Subnet creation

Branch naming: `branch/YYYYMMDD-JIRAID-appacronym-environment-resource-type-details`

### Workloads Repository
**`tf-landingzones-infra--azure-workloads-infra`**

Routes to this repository for:
- **Compute**: VMs, VMSS, App Service, AKS, Container Instances
- **Networking**: NSGs, Load Balancers, Application Gateway, VPN Gateway
- **Storage**: Storage Accounts, Blob Storage, File Shares
- **Databases**: SQL Server, SQL Database, CosmosDB, MySQL, PostgreSQL
- **Analytics**: Synapse, Data Lake, Data Factory, EventHub
- **Monitoring**: Application Insights, Log Analytics, Monitor
- **Security**: Key Vault, App Config, Secrets

Branch naming: `branch/YYYYMMDD-JIRAID-appacronym-environment-resource-type-details`

### Modules Repository
**`tf-modules--azure-tf-modules`**

Provides reusable Terraform modules for:
- Resource group patterns
- Network infrastructure
- Compute resources
- Database templates
- Security configurations
- Monitoring setups

## Naming Conventions

### Resource Group Names
```
rg-{service-domain}-{env}-{number}

Examples:
- rg-core-networking-prd-01
- rg-analytics-np-01
- rg-keyvault-prd-01
```

### Folder Paths
```
{subscription}/{prod|non-prod}/{service-domain}/{workload}/{resource-group}

Examples:
- root/prod/core/myapp/rg-myapp-prd-01
- root/non-prod/analytics/data-pipeline/rg-analytics-np-01
```

### Terraform Files
```
azure-rg-{appacronym}-{env}-{number}.tf

Examples:
- azure-rg-myapp-prd-01.tf
- azure-rg-analytics-np-01.tf
```

### Branch Names
```
branch/YYYYMMDD-JIRAID-{appacronym}-{env}-{resource-type}-{details}

Examples:
- branch/20260513-JIRAID001-myapp-prd-rg-creation
- branch/20260513-JIRAID002-analytics-np-subnet-vpc
```

## Environment Mappings

### Folder Path vs File Name Environments

| Use Case | Folder Path | File Name | Example |
|----------|------------|-----------|---------|
| Production | `prd` | `prod` | `azure-rg-myapp-prod-01.tf` in `rg-prod-01` folder |
| Non-Production | `np` | `np` | `azure-rg-myapp-np-01.tf` in `rg-np-01` folder |

## Workload Structure

### Standard Folder Layout
```
{workload-root}/
├── iam/                    # Identity and Access Management
├── resources/              # Primary resource definitions
│   ├── main.tf
│   ├── provider.tf
│   ├── variables.tf
│   ├── terraform.tfvars
│   └── terragrunt.hcl
├── resource-budgets/       # Budget and cost controls
│   ├── main.tf
│   ├── variables.tf
│   ├── terraform.tfvars
│   └── terragrunt.hcl
└── resource-policies/      # Policies and governance
    ├── main.tf
    ├── variables.tf
    ├── terraform.tfvars
    └── terragrunt.hcl
```

### Standard File Set
Each module folder includes:
- `main.tf` - Primary resource definitions
- `provider.tf` - Provider configuration
- `variables.tf` - Variable definitions
- `terraform.tfvars` - Variable values
- `terragrunt.hcl` - Terragrunt configuration

## IP Address Management

### IPADDR Files Location
- **Production**: `root-lz/core-shared/network/IPADDR-production.md`
- **Non-Production**: `root-lz/core-shared/network/IPADDR-nonproduction.md`

### Default Subnet Configuration
- **Default prefix**: `/28` (16 usable IP addresses)
- **Scope**: Per service domain
- **Allocation**: Automatic from IPADDR files
- **Tracking**: Service domain aware to prevent overlaps

### Allocation Process
1. Identify service domain from application acronym
2. Fetch appropriate IPADDR file (prod/non-prod)
3. Locate service domain section
4. Select available `/28` range
5. Propose to user with available ranges shown
6. Use selected range in subnet Terraform code

## Validation & Checks

### Pre-Implementation Checks
- [ ] Environment type confirmed (Commercial vs Government)
- [ ] Azure CLI authenticated (`az login`)
- [ ] Subscription/resource group access verified
- [ ] Target repositories accessible
- [ ] Application acronym provided
- [ ] Branch naming convention understood

### Safe Terraform Commands
The agent may run:
- `terraform fmt` - Format Terraform files
- `terraform validate` - Validate syntax
- `terraform init` (if needed)

The agent will NOT run without explicit user request:
- `terraform plan`
- `terraform apply`
- `terraform destroy`
- `az` commands that modify infrastructure

## Constraints & Rules

### Absolute Constraints
- NO direct Azure Portal or CLI modifications
- ALL infrastructure via Terraform only
- NO assumptions about target subscriptions/RGs
- NO invented module names, variable names, or resource IDs
- NO destructive commands without explicit approval
- NO cloning repos without user consent

### Required Validation
- Subscription/RG must match environment type
- Folder paths must follow conventions
- File names must follow naming patterns
- Branch names must follow template
- All parameters must be gathered from user

## Conversation Flow

The agent follows a 20-step workflow:

1. Confirm target environment
2. Gather infrastructure requirements
3. Determine repository routing
4. Collect application acronym
5. (Optional) Gather subnet-specific details
6. Confirm branch naming
7. Request Azure CLI authentication
8. Discover subscriptions/resource groups
9. Provide manual input if not authenticated
10. Validate subscription type
11. Identify prod/non-prod workload
12. Show/gather service domain RG
13. Confirm target path
14. Gather remaining requirements
15. Search for target repository
16. Inspect patterns in repos
17. Create/switch to branch
18. Implement Terraform code
19. Run validation checks
20. Summarize changes and next steps

## Output Format

### Checkpoint Updates
- Prerequisite status
- Chosen branch name
- Selected subscription/resource group
- Module/pattern selected
- Files changed
- Validation status
- Open questions/blockers

### Final Summary
- What was added/changed
- Repository path used
- Branch created
- Subscription and RG selected
- Commands user still needs to run

## Integration Points

### GitHub Integration
- Repository cloning
- Branch creation/switching
- Commit messaging
- Pull request readiness

### Terraform Integration
- Module discovery
- Variable management
- State handling (local/remote)
- Validation commands

### Azure Integration
- Subscription listing
- Resource group discovery
- Permissions verification
- Cloud type validation

## Error Handling

### Common Issues
- **Not authenticated**: Prompt for `az login`
- **No repo access**: Ask for manual path
- **Missing details**: Ask for required input
- **Validation failure**: Show error, request fix
- **Permission denied**: Ask to verify access

### Recovery Procedures
- Re-authenticate with `az login`
- Provide manual subscription/RG paths
- Gather missing required information
- Fix Terraform syntax issues
- Verify repository permissions

## Version History

### v1.0 (May 2026)
- Initial release
- Support for Azure Commercial and Government
- 20-step workflow
- Comprehensive routing logic
- IP address automation
- Standard naming conventions

---

**Last Updated**: May 2026
**Status**: Production Ready
