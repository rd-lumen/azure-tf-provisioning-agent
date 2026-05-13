# Quick Reference

One-page guide for the Azure Terraform Provisioning Agent.

## When to Use This Agent

Use when you need to:
- Create/manage Azure resource groups
- Create/manage Azure virtual networks
- Create/manage Azure subnets
- Deploy workload resources (VMs, databases, storage, etc.)
- Follow CenturyLink's Terraform conventions

## Quick Checklist

**Before Starting**:
- [ ] Azure CLI installed (`az --version`)
- [ ] Terraform installed (`terraform --version`)
- [ ] Git installed and configured
- [ ] GitHub access verified
- [ ] Know your Azure subscription(s)

**Have Ready**:
- [ ] Application acronym (2-5 chars)
- [ ] Environment (Production or Non-Production)
- [ ] Cloud type (Azure Commercial or Azure Government)
- [ ] Service domain (analytics, web, database, etc.)
- [ ] Resource requirements

## The 20-Step Workflow (Simplified)

| Phase | Steps | What Happens |
|-------|-------|--------------|
| Requirements | 1-4 | Gather what you need, where it goes, application name |
| Optional | 4a-4c | If subnets: gather details, IP allocation |
| Branch | 6 | Create branch with standard naming |
| Auth | 7-9 | Authenticate or provide manual paths |
| Validation | 10-14 | Verify subscription, environment, paths |
| Implementation | 15-19 | Clone repo, find patterns, implement code, validate |
| Summary | 20 | Report what was created |

## Key Routing Decision

```
CORE INFRASTRUCTURE                 WORKLOADS INFRASTRUCTURE
(tf-core-it-infra)                 (tf-landingzones-infra)

- Management Groups                - Virtual Machines
- Resource Groups         ←→        - App Service
- Virtual Networks                 - SQL Database
- Subnets                          - Storage Accounts
                                  - Key Vault
                                  - Any other resource
```

## Naming Quick Reference

### Resource Group
```
rg-{domain}-{env}-{number}
rg-analytics-prd-01
```

### Folder Path
```
root/{prod|non-prod}/{domain}/{workload}/{rg}/
root/non-prod/analytics/myapp/rg-analytics-np-01/
```

### Terraform File
```
azure-rg-{acronym}-{env}-{number}.tf
azure-rg-myapp-np-01.tf
```

### Branch Name
```
branch/YYYYMMDD-JIRAID-{acronym}-{env}-{type}-{details}
branch/20260513-JIRAID001-myapp-np-rg-creation
```

## Environment Codes

| Context | Production | Non-Prod |
|---------|-----------|----------|
| Folder paths | `prd` | `np` |
| File names | `prod` | `np` |

## Common Service Domains

```
core        - Networking, foundations
analytics   - Data & analytics
web         - Web applications
database    - Data storage
compute     - VMs, containers
security    - KeyVault, identity
monitoring  - Observability
dev         - Development
test        - Testing
```

## Quick Commands

**Authenticate Azure**:
```bash
az login
az account set --subscription "subscription-name"
```

**Initialize Terraform**:
```bash
cd path/to/resource/group/resources
terraform init
```

**Validate (Safe)**:
```bash
terraform fmt           # Format
terraform validate      # Check syntax
```

**Plan (Use Carefully)**:
```bash
terraform plan          # Show what will change
```

**Apply (Use When Ready)**:
```bash
terraform apply         # Make the changes
```

## Workflows by Scenario

### Scenario 1: Create a New Resource Group

```
1. Run agent
2. Select: Azure Commercial / Non-Production
3. Request: New resource group
4. Provide: analytics (acronym)
5. Confirm: Branch name
6. Authenticate: az login
7. Agent creates: RG and Terraform code
8. Review code and create PR
```

### Scenario 2: Create a Subnet

```
1. Run agent
2. Select: Azure Government / Production
3. Request: New subnet
4. Provide: myapp (acronym), /28 CIDR (or auto-allocate)
5. Confirm: Branch name
6. Authenticate: az login
7. Agent creates: Subnet Terraform code
8. Agent allocates: IP from IPADDR file
9. Review code and create PR
```

### Scenario 3: Deploy Application Resource

```
1. Run agent
2. Select: Azure Commercial / Non-Production
3. Request: Virtual Machine deployment
4. Provide: web (acronym), region, size
5. Confirm: Branch name (routes to workloads repo)
6. Authenticate: az login
7. Agent creates: VM Terraform code
8. Agent uses patterns from module repo
9. Review code and create PR
```

## Important Rules

### DO ✓
- Use agent for all Terraform work
- Authenticate with `az login`
- Review generated code
- Follow naming conventions
- Ask agent for help
- Check patterns in repos

### DON'T ✗
- Create resources via Azure Portal
- Modify infrastructure via `az` CLI directly
- Skip code review
- Run `terraform apply` without `terraform plan`
- Invent resource names or IDs
- Make assumptions about subscriptions

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Not authenticated" | Run `az login` |
| "Repository not found" | Agent will ask to clone it |
| "terraform validate failed" | Fix errors shown, re-run |
| "Wrong resource group" | Start over with correct one |
| "Can't create branch" | Check GitHub permissions |

## File Locations

| File | Purpose |
|------|---------|
| README.md | Full overview |
| azure-terraform-provisioning.agent.md | Complete specification |
| azure-terraform-agent-spec.md | Configuration details |
| docs/workflow.md | 20-step process detail |
| docs/routing-logic.md | Repository routing rules |
| docs/naming-conventions.md | Naming patterns |

## Example: Complete Workflow

```
$ # Scenario: Create prod analytics RG with subnets

$ az login
# [Authenticate]

$ # Run agent
Agent: Which environment? 
You: Azure Commercial

Agent: What to create?
You: Resource group with subnets for analytics

Agent: Application acronym?
You: analytics

Agent: Routing to: tf-core-it-infra--azure-coreit-infra
Agent: Creating branch: branch/20260513-JIRAID001-analytics-prd-rg-subnet

Agent: Discovering subscriptions...
# [Lists subscriptions]

Agent: Select subscription?
You: Production

Agent: Creating Terraform files...
# [Creates files]

Agent: Validating...
✓ terraform fmt passed
✓ terraform validate passed

Agent: Summary:
- Repository: tf-core-it-infra--azure-coreit-infra
- Branch: branch/20260513-JIRAID001-analytics-prd-rg-subnet
- Files: resources/main.tf, variables.tf, terraform.tfvars, terragrunt.hcl
- Next: Create PR for review

$ # Review code and create PR
$ git log --oneline
$ git push origin branch/20260513-JIRAID001-analytics-prd-rg-subnet
$ # Create PR on GitHub
```

## Support

- **Questions about workflow**: See docs/workflow.md
- **Questions about routing**: See docs/routing-logic.md
- **Questions about naming**: See docs/naming-conventions.md
- **Contribution ideas**: See CONTRIBUTING.md
- **License/Legal**: See LICENSE

## Links

- [Full README](README.md)
- [Agent Specification](azure-terraform-provisioning.agent.md)
- [Workflow Guide](docs/workflow.md)
- [Routing Logic](docs/routing-logic.md)
- [Naming Conventions](docs/naming-conventions.md)

---

**Version**: 1.0 | **Last Updated**: May 2026 | **Status**: Ready to Use
