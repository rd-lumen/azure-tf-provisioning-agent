# Routing Logic Guide

This document explains how the Azure Terraform Provisioning Agent determines which repository to use for your infrastructure changes.

## Quick Reference

| Infrastructure Type | Repository | Branch Prefix |
|-------------------|-----------|---------------|
| Management Group | `tf-core-it-infra--azure-coreit-infra` | `branch/YYYYMMDD-...` |
| Resource Group | `tf-core-it-infra--azure-coreit-infra` | `branch/YYYYMMDD-...` |
| Virtual Network (VNet) | `tf-core-it-infra--azure-coreit-infra` | `branch/YYYYMMDD-...` |
| Subnet | `tf-core-it-infra--azure-coreit-infra` | `branch/YYYYMMDD-...` |
| **All Workload Resources** | `tf-landingzones-infra--azure-workloads-infra` | `branch/YYYYMMDD-...` |

## Repository Details

### Core Infrastructure Repository
**Name**: `tf-core-it-infra--azure-coreit-infra`

**Purpose**: Manage foundational cloud infrastructure

**What Goes Here**:
1. **Management Groups** - Organizational hierarchy
2. **Resource Groups** - Container for resources
3. **Virtual Networks (VNets)** - Network infrastructure
4. **Subnets** - Network segmentation

**Example Paths**:
```
root/
├── prod/
│   ├── core/
│   │   └── rg-core-networking-prd-01/
│   └── analytics/
│       └── rg-analytics-prd-01/
└── non-prod/
    ├── core/
    │   └── rg-core-networking-np-01/
    └── dev/
        └── rg-dev-np-01/
```

**When to Use**: Only when creating management groups, resource groups, vnets, or subnets

### Workloads Repository
**Name**: `tf-landingzones-infra--azure-workloads-infra`

**Purpose**: Manage application and workload resources

**What Goes Here**: All resource types NOT in core infrastructure:

#### Compute Resources
- Virtual Machines (VMs)
- Virtual Machine Scale Sets (VMSS)
- App Service / App Service Plans
- Azure Kubernetes Service (AKS)
- Container Instances
- Batch
- Logic Apps
- Functions

#### Networking Resources
- Network Security Groups (NSGs)
- Load Balancers
- Application Gateway
- VPN Gateway
- ExpressRoute
- Network Interfaces
- Public IPs
- Route Tables

#### Storage Resources
- Storage Accounts
- Blob Storage
- File Shares
- Queue Storage
- Table Storage
- Data Lake Storage

#### Database Resources
- SQL Server / SQL Database
- MySQL / PostgreSQL
- CosmosDB
- Redis Cache
- Elastic Database Pools
- Managed Instance

#### Analytics Resources
- Synapse Analytics
- Data Lake Analytics
- Data Factory
- Event Hub
- Stream Analytics
- HDInsight

#### Monitoring & Logging
- Application Insights
- Log Analytics Workspace
- Azure Monitor
- Diagnostic Settings

#### Security Resources
- Key Vault (when standalone, not for core)
- App Configuration
- Managed Identity
- Secrets and Certificates

#### Integration Resources
- Service Bus
- Event Grid
- API Management

#### Example Paths**:
```
root/
├── prod/
│   ├── analytics/
│   │   └── analytics-analytics/
│   │       └── rg-analytics-prd-01/
│   │           └── resources/
│   │               └── main.tf
│   └── web/
│       └── web-myapp/
│           └── rg-web-prd-01/
│               └── resources/
│                   └── main.tf
└── non-prod/
    ├── dev/
    │   └── dev-database/
    │       └── rg-database-np-01/
    │           └── resources/
    │               └── main.tf
    └── test/
        └── test-monitoring/
            └── rg-monitoring-np-01/
                └── resources/
                    └── main.tf
```

**When to Use**: For everything except core infrastructure (management groups, RGs, VNets, subnets)

### Modules Repository
**Name**: `tf-modules--azure-tf-modules`

**Purpose**: Provide reusable Terraform modules

**What's Here**:
- Resource templates
- Common patterns
- Variable definitions
- Best practices

**How It's Used**:
- Agent inspects this repo to find patterns
- Copies module references into implementation repos
- Follows established conventions from modules

**Example Modules**:
- `modules/azure-resource-group`
- `modules/azure-vnet`
- `modules/azure-vm`
- `modules/azure-sql-database`
- `modules/azure-key-vault`

## Decision Logic

### Step 1: Identify Infrastructure Type

**Ask Yourself**: What am I creating or modifying?

| Answer | Result |
|--------|--------|
| Management Group | Core repo |
| Resource Group | Core repo |
| Virtual Network | Core repo |
| Subnet | Core repo |
| Anything else | Workload repo |

### Step 2: Verify Cloud Environment

**Check**: Does this match the selected environment?

| Environment | Validation |
|-------------|-----------|
| Azure Commercial | Standard Azure subscriptions |
| Azure Government | Government Cloud subscriptions |

### Step 3: Determine Subscription Level

**Decide**: Is this for prod or non-prod?

| Level | Folder Path | Impact |
|-------|------------|--------|
| Production | `root/prod/...` | Use `prd` in names |
| Non-Production | `root/non-prod/...` | Use `np` in names |

### Step 4: Select Repository

**Route Based On**:

```
IF (Management Group OR Resource Group OR VNet OR Subnet)
  USE: tf-core-it-infra--azure-coreit-infra
ELSE
  USE: tf-landingzones-infra--azure-workloads-infra
```

## Real-World Examples

### Example 1: Create a New Resource Group
```
User: "I need a new resource group for my data team"

Agent Reasoning:
1. Infrastructure Type: Resource Group ✓
2. Environment: Azure Commercial ✓
3. Level: Non-Production ✓
4. Repository: tf-core-it-infra--azure-coreit-infra ✓
```

### Example 2: Deploy a SQL Database
```
User: "I need a SQL database for my application"

Agent Reasoning:
1. Infrastructure Type: SQL Database (NOT core) ✓
2. Environment: Azure Government ✓
3. Level: Production ✓
4. Repository: tf-landingzones-infra--azure-workloads-infra ✓
```

### Example 3: Create Subnets in Existing VNet
```
User: "I need two subnets in our core networking VNet"

Agent Reasoning:
1. Infrastructure Type: Subnet ✓
2. Environment: Azure Commercial ✓
3. Level: Production ✓
4. Repository: tf-core-it-infra--azure-coreit-infra ✓
```

### Example 4: Set Up Application Monitoring
```
User: "I want Application Insights and Log Analytics for my app"

Agent Reasoning:
1. Infrastructure Type: Monitoring (NOT core) ✓
2. Environment: Azure Government ✓
3. Level: Non-Production ✓
4. Repository: tf-landingzones-infra--azure-workloads-infra ✓
```

### Example 5: Multi-Part Request
```
User: "I need a resource group, VNet, subnet, and then deploy a VM"

Agent Reasoning:
Part 1 (RG, VNet, Subnet):
1. Infrastructure Type: Resource Group, VNet, Subnet (core) ✓
2. Repository: tf-core-it-infra--azure-coreit-infra ✓
3. Action: Create branch and implement

Part 2 (VM):
1. Infrastructure Type: Virtual Machine (NOT core) ✓
2. Repository: tf-landingzones-infra--azure-workloads-infra ✓
3. Action: Create separate branch or add to existing implementation

Recommendation: Two separate branches and PRs for cleaner code reviews
```

## Branch Naming Convention

Both repositories use the same branch naming pattern:

```
branch/YYYYMMDD-JIRAID-appacronym-environment-resource-type-details
```

**Components**:
- `YYYYMMDD`: Creation date (e.g., 20260513)
- `JIRAID`: Work tracking ID (e.g., JIRAID001)
- `appacronym`: Application acronym (e.g., analytics)
- `environment`: Environment type (e.g., prd, np)
- `resource-type`: What you're creating (e.g., rg, subnet, vm)
- `details`: Additional context (e.g., creation, update, migration)

**Examples**:
```
branch/20260513-JIRAID001-analytics-np-rg-creation
branch/20260513-JIRAID002-myapp-prd-subnet-update
branch/20260513-JIRAID003-web-np-vm-deployment
branch/20260513-JIRAID004-db-prd-managed-identity
```

## Common Mistakes to Avoid

### ❌ Mistake 1: Putting Resources in Wrong Repo
```
WRONG: SQL Database code in tf-core-it-infra--azure-coreit-infra
RIGHT: SQL Database code in tf-landingzones-infra--azure-workloads-infra
```

### ❌ Mistake 2: Mixed Core and Workload in One PR
```
WRONG: RG + VM changes in single PR
RIGHT: RG in core-repo PR, VM in workload-repo PR
```

### ❌ Mistake 3: Wrong Environment Prefix
```
WRONG: Using 'prd' in non-prod path
RIGHT: Using 'np' in non-prod path, 'prd' in prod path
```

### ❌ Mistake 4: Assuming Repository Structure
```
WRONG: Creating new folder structure without checking patterns
RIGHT: Inspecting existing RGs and copying the pattern
```

## Collaboration Guidelines

### Code Review Process
1. Branch created in correct repository ✓
2. Terraform code follows patterns from modules repo ✓
3. Naming conventions matched existing infrastructure ✓
4. Security policies applied (Key Vault, RBAC, etc.) ✓
5. Approved by infrastructure team ✓
6. Merged to main branch ✓

### When to Ask for Help
- "Which repo should this go in?" → Review this guide
- "What should the folder structure be?" → Check existing patterns
- "Is this a core or workload resource?" → See Quick Reference table
- "How do I organize this?" → Check Real-World Examples section

## Summary Checklist

Before implementing, verify:

- [ ] Infrastructure type identified
- [ ] Correct repository selected (core vs workload)
- [ ] Environment type confirmed (Commercial vs Government)
- [ ] Subscription level chosen (prod vs non-prod)
- [ ] Branch name follows template
- [ ] Application acronym defined
- [ ] Folder path matches existing patterns
- [ ] Module templates reviewed
- [ ] Ready to implement

---

**Need More Help?** Check workflow.md for the step-by-step process.
