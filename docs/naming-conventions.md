# Naming Conventions Guide

This document defines and explains all naming conventions used by the Azure Terraform Provisioning Agent.

## Overview

Consistent naming is critical for:
- Finding and managing resources
- Automated discovery and routing
- Cost tracking and billing
- Security policies and RBAC
- Team communication

## Resource Group Naming

### Format
```
rg-{service-domain}-{env}-{number}
```

### Components

| Component | Values | Purpose | Example |
|-----------|--------|---------|---------|
| `rg-` | Fixed prefix | Identifies as resource group | rg |
| `{service-domain}` | core, analytics, web, db, etc. | Functional area | analytics |
| `{env}` | `prd` (prod) or `np` (non-prod) | Environment | prd |
| `{number}` | 01, 02, 03, ... | Sequential identifier | 01 |

### Examples

#### Production Examples
```
rg-core-networking-prd-01       # Production core networking
rg-analytics-prd-01              # Production analytics
rg-web-prd-01                    # Production web
rg-database-prd-01               # Production databases
rg-security-prd-01               # Production security/KeyVault
rg-monitoring-prd-01             # Production monitoring
```

#### Non-Production Examples
```
rg-core-networking-np-01         # Non-prod core networking
rg-analytics-np-01               # Non-prod analytics
rg-dev-np-01                     # Development
rg-test-np-01                    # Testing
rg-qa-np-01                      # QA/Staging
```

### Service Domain Names

Common service domains:

| Domain | Purpose | Examples |
|--------|---------|----------|
| `core` | Foundation infrastructure | Networking, DNS, DDOS |
| `analytics` | Data & analytics | Synapse, Data Lake, Data Factory |
| `web` | Web applications | App Service, Front Door, CDN |
| `database` | Data storage | SQL, CosmosDB, Cache |
| `compute` | Compute resources | VMs, Batch, AKS |
| `monitoring` | Observability | App Insights, Log Analytics |
| `security` | Identity & secrets | Key Vault, App Config |
| `integration` | Integration services | Service Bus, Event Hub |
| `dev` | Development only | Temporary resources |
| `test` | Testing only | Test infrastructure |

### Number Sequencing

- Start with `01` for first resource group in each domain
- Increment for additional RGs: `02`, `03`, etc.
- Purpose: Handle multiple RGs per domain if needed

Example:
```
rg-analytics-prd-01    # First analytics RG
rg-analytics-prd-02    # Second analytics RG (if needed)
```

## Folder Path Naming

### Format
```
{subscription}/{environment}/{service-domain}/{workload}/{resource-group}/
```

### Components

| Level | Values | Purpose |
|-------|--------|---------|
| subscription | `root`, `hub`, custom | Root directory for cloud |
| environment | `prod` or `non-prod` | Environment folder |
| service-domain | analytics, web, core, etc. | Functional area |
| workload | `{type}-{acronym}` | Specific workload |
| resource-group | `rg-name-env-01` | RG folder |

### Examples

#### Production Path
```
root/prod/analytics/analytics-myapp/rg-analytics-prd-01/
│
├── iam/
├── resources/
│   ├── main.tf
│   ├── variables.tf
│   ├── terraform.tfvars
│   └── terragrunt.hcl
├── resource-budgets/
└── resource-policies/
```

#### Non-Production Path
```
root/non-prod/web/web-devapp/rg-web-np-01/
│
├── iam/
├── resources/
│   ├── main.tf
│   ├── variables.tf
│   ├── terraform.tfvars
│   └── terragrunt.hcl
├── resource-budgets/
└── resource-policies/
```

### Folder Naming Rules

**Subscription Level**:
- `root` - Standard production/non-prod split
- `hub` - Central hub-and-spoke architecture
- Custom (if needed) - For special cases

**Environment Level**:
- `prod` - Production workloads
- `non-prod` - Everything non-production (dev, test, staging)

**Service Domain**:
- Keep short: 3-12 characters
- Lowercase only
- Descriptive of purpose
- Match across team

**Workload Folder**:
- Format: `{domain}-{acronym}`
- domain: service-domain name
- acronym: 3-5 char application acronym
- Example: `analytics-myapp`, `web-ecommerce`

**Resource Group Folder**:
- Must match actual Azure resource group name
- Follows naming convention above
- Example: `rg-analytics-prd-01`

## Terraform File Naming

### Format
```
azure-rg-{appacronym}-{env}-{number}.tf
```

### Components

| Component | Values | Purpose | Example |
|-----------|--------|---------|---------|
| `azure-` | Fixed prefix | Identifies as Azure | azure |
| `rg-` | Fixed infix | Indicates resource group | rg |
| `{appacronym}` | myapp, analytics, web, etc. | Application | myapp |
| `{env}` | `np` or `prod` | Environment | np |
| `{number}` | 01, 02, etc. | Sequential | 01 |

### Environment Mapping

Important: Folder path uses different codes than file names!

| Context | Prod Code | Non-Prod Code | Example |
|---------|-----------|---------------|---------|
| **Folder Path** | `prd` | `np` | `root/prod/...`, `root/non-prod/...` |
| **File Name** | `prod` | `np` | `azure-rg-myapp-prod-01.tf` |
| **File Name** | `prod` | `np` | `azure-rg-myapp-np-01.tf` |

### Examples

#### Production Files
```
azure-rg-analytics-prod-01.tf
azure-rg-myapp-prod-01.tf
azure-rg-database-prod-02.tf
```

#### Non-Production Files
```
azure-rg-analytics-np-01.tf
azure-rg-myapp-np-01.tf
azure-rg-dev-np-01.tf
azure-rg-test-np-01.tf
```

### Application Acronym

**Rules**:
- 2-5 characters
- Lowercase
- No special characters (hyphens OK in some cases)
- Must be unique or specific within context
- Do NOT invent - always ask user

**Examples**:
```
myapp      → 5 chars
web        → 3 chars
analytics  → 9 chars
db         → 2 chars
ecom       → 4 chars
```

## Branch Naming

### Format
```
branch/YYYYMMDD-JIRAID-appacronym-environment-resource-type-details
```

### Components

| Component | Format | Purpose | Example |
|-----------|--------|---------|---------|
| `branch/` | Fixed prefix | Git convention | branch/ |
| YYYYMMDD | Date format | Creation date | 20260513 |
| JIRAID | Ticket ID | Work tracking | JIRAID001 |
| appacronym | 2-5 chars | Application | analytics |
| environment | prd or np | Environment | prd |
| resource-type | Short type | What's being created | rg |
| details | Descriptive | Specifics | creation |

### Examples

#### Resource Group Branch
```
branch/20260513-JIRAID001-analytics-prd-rg-creation
branch/20260513-JIRAID002-myapp-np-rg-update
```

#### Subnet Branch
```
branch/20260513-JIRAID003-analytics-prd-subnet-creation
branch/20260513-JIRAID004-web-np-subnet-update
```

#### Workload Branch
```
branch/20260513-JIRAID005-database-prd-sql-deployment
branch/20260513-JIRAID006-web-np-appservice-setup
```

### Resource Type Abbreviations

| Type | Abbreviation | Example |
|------|--------------|---------|
| Resource Group | `rg` | `analytics-prd-rg-creation` |
| Subnet | `subnet` | `core-prd-subnet-creation` |
| Virtual Network | `vnet` | `analytics-prd-vnet-creation` |
| Virtual Machine | `vm` | `web-prd-vm-deployment` |
| App Service | `app` | `web-prd-app-setup` |
| SQL Database | `sql` | `database-prd-sql-creation` |
| Key Vault | `kv` | `security-prd-kv-creation` |
| Storage | `storage` | `analytics-prd-storage-setup` |

### Branch Naming Rules

✅ **Do**:
- Use lowercase
- Use hyphens to separate
- Include JIRAID for tracking
- Be specific with resource type
- Add details when helpful

❌ **Don't**:
- Use uppercase
- Use underscores
- Skip date or tracking ID
- Be too generic (branch/update)
- Include special characters

## Tag Naming

### Standardized Tags

Tags for all Azure resources:

| Tag | Format | Examples |
|-----|--------|----------|
| `Environment` | `Production`, `Non-Production` | `Production` |
| `CostCenter` | Accounting code | `CC-12345` |
| `Owner` | Team name | `DataEngineeringTeam` |
| `Application` | App acronym | `analytics` |
| `CreatedDate` | YYYY-MM-DD | `2026-05-13` |
| `CreatedBy` | User/Service | `terraform` |
| `ManagedBy` | Tool | `terraform` |

### Tag Implementation

In Terraform:

```hcl
locals {
  common_tags = {
    Environment = var.environment
    CostCenter  = var.cost_center
    Owner       = var.owner_team
    Application = var.app_acronym
    CreatedDate = var.created_date
    CreatedBy   = var.created_by
    ManagedBy   = "terraform"
  }
}

resource "azurerm_resource_group" "main" {
  name     = var.resource_group_name
  location = var.location
  tags     = merge(local.common_tags, var.additional_tags)
}
```

## Summary Checklist

Before creating resources, verify:

- [ ] Resource group name follows: `rg-{domain}-{env}-{number}`
- [ ] Folder path follows: `{subscription}/{environment}/{domain}/{workload}/{rg}/`
- [ ] File names follow: `azure-rg-{acronym}-{env}-{number}.tf`
- [ ] Branch name follows: `branch/YYYYMMDD-JIRAID-{acronym}-{env}-{type}-{details}`
- [ ] Environment code matches (prd/np in paths, prod/np in files)
- [ ] Service domain is consistent across team
- [ ] Application acronym is unique or context-specific
- [ ] All names are lowercase (except tags)
- [ ] No special characters except hyphens
- [ ] Tags include standard fields

## Examples by Scenario

### Scenario 1: New Analytics Application (Prod)

Resource Group:
```
rg-analytics-prd-01
```

Path:
```
root/prod/analytics/analytics-myapp/rg-analytics-prd-01/
```

Files:
```
azure-rg-myapp-prod-01.tf
```

Branch:
```
branch/20260513-JIRAID001-myapp-prd-rg-creation
```

Tags:
```
Environment: Production
Application: myapp
Owner: DataTeam
```

### Scenario 2: Development Web App (Non-Prod)

Resource Group:
```
rg-web-np-01
```

Path:
```
root/non-prod/web/web-devapp/rg-web-np-01/
```

Files:
```
azure-rg-devapp-np-01.tf
```

Branch:
```
branch/20260513-JIRAID002-devapp-np-web-creation
```

Tags:
```
Environment: Non-Production
Application: devapp
Owner: WebTeam
```

---

**Next**: See routing-logic.md to understand repository organization.
