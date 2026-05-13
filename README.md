# Azure Terraform Provisioning Agent

An intelligent agent for CenturyLink Azure landing zone Terraform automation, designed to streamline infrastructure-as-code operations across Azure subscriptions and resource groups.

## Overview

The Azure Terraform Provisioning Agent is a specialized automation tool that:

- **Gathers requirements** from users in natural language
- **Validates prerequisites** including Azure CLI authentication and subscription access
- **Discovers resources** including subscriptions, resource groups, and existing infrastructure
- **Routes changes intelligently** between core infrastructure and workload repositories
- **Implements Terraform code** following CenturyLink conventions and best practices
- **Validates implementations** using `terraform fmt` and `terraform validate`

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

### Quick Start

1. **Read the Agent Specification**
   ```bash
   cat azure-terraform-provisioning.agent.md
   ```

2. **Invoke the Agent**
   Provide the agent with:
   - Target environment (Azure Commercial or Azure Government)
   - Infrastructure type to create/update
   - Application acronym and naming preferences
   - (Optional) Repository paths if already cloned locally

3. **Follow the Workflow**
   The agent will guide you through a 20-step conversation flow to:
   - Confirm requirements
   - Validate access
   - Discover existing resources
   - Create appropriate git branches
   - Implement Terraform code
   - Run validation checks

## Agent Specification

The agent is defined in `azure-terraform-provisioning.agent.md` with comprehensive details on:

- **Constraints**: What the agent will and won't do
- **Conversation Flow**: 20-step guided workflow
- **Resource Discovery**: How to list and select target resources
- **Naming Conventions**: Folder and file naming patterns
- **IP Address Management**: Automatic CIDR block allocation
- **Repository Workflow**: How changes are organized and validated
- **Output Format**: What you can expect at each checkpoint

## Folder Structure

```
azure-tf-agent/
├── README.md                                    # This file
├── LICENSE                                       # MIT License
├── .gitignore                                    # Git ignore rules
├── CONTRIBUTING.md                               # Contribution guidelines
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

## Example Workflows

### Create a New Resource Group
1. Agent asks: Target environment?
2. You answer: "Azure Commercial"
3. Agent asks: What infrastructure?
4. You answer: "Create a new resource group for my app"
5. Agent guides through naming, validation, and Terraform implementation

### Create a Subnet
1. Agent identifies: Subnet creation (routes to core-it-infra)
2. Gathers: Subscription ID, resource group, CIDR requirements
3. Fetches: IP space from IPADDR file
4. Creates: Branch `branch/20260513-JIRAID-myapp-prd-subnet-details`
5. Implements: Terraform code in networking module
6. Validates: Using terraform fmt and validate
7. Reports: Files changed and next steps

### Create a Workload
1. Agent identifies: Workload-specific resource (routes to workloads-infra)
2. Gathers: Application acronym, resource type, configuration details
3. Creates: Branch and folder structure
4. Implements: Using patterns from tf-modules--azure-tf-modules
5. Validates: Terraform syntax and formatting
6. Reports: Summary and validation status

## Common Issues & Troubleshooting

### Authentication Issues
**Problem**: "Not authenticated with Azure CLI"
**Solution**: Run `az login` and select the appropriate subscription

**Problem**: "No access to subscription"
**Solution**: Verify subscription permissions with your administrator

### Repository Issues
**Problem**: "Repository not found locally"
**Solution**: Agent will ask before cloning. Ensure you have GitHub access.

**Problem**: "Cannot create branch"
**Solution**: Ensure you have write permissions to the target repository

### Terraform Issues
**Problem**: "terraform validate" fails
**Solution**: Review the validation error and check for:
- Missing variable definitions
- Incorrect provider configuration
- Module references
- Syntax errors

## Contribution Guidelines

See [CONTRIBUTING.md](CONTRIBUTING.md) for details on:
- Reporting issues
- Suggesting improvements
- Submitting updates to agent logic
- Testing changes

## Support & Feedback

For issues, questions, or feedback:
1. Check the [docs/](docs/) folder for detailed guides
2. Review the agent specification for constraints and conventions
3. Contact the CenturyLink infrastructure team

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
