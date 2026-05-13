# Workflow Guide

This guide explains the 20-step conversation flow used by the Azure Terraform Provisioning Agent.

## Overview

The agent follows a structured conversation flow to safely and correctly implement infrastructure changes. Each step builds on the previous one to gather requirements, validate prerequisites, and execute changes.

## The 20-Step Workflow

### Phase 1: Gathering Requirements (Steps 1-4)

#### Step 1: Confirm Environment
**What**: Ask which environment app provisioning is planned for
**Options**: 
- `Azure Commercial` (standard Azure subscriptions)
- `Azure Government` (Government Cloud subscriptions)
**Why**: Determines which cloud endpoints and validation rules apply

**Example Dialog**:
```
Agent: Which environment are you provisioning for: Azure Commercial or Azure Government?
User: Azure Commercial
```

#### Step 2: Gather Infrastructure Requirements
**What**: Ask what infrastructure needs to be created or updated
**Collect**: Type of resource, scale, dependencies
**Why**: Determines routing and implementation approach

**Example Dialog**:
```
Agent: What infrastructure needs to be created or updated?
User: I need a new resource group with subnets for my data analytics workload
```

#### Step 3: Determine Routing
**What**: Analyze requirements and determine target repository
**Decision Tree**:
- Is it management group, resource group, vnet, or subnet? → `tf-core-it-infra--azure-coreit-infra`
- Is it compute, storage, database, or other workload? → `tf-landingzones-infra--azure-workloads-infra`
**Why**: Different repos handle different infrastructure layers

**Example**:
```
Agent: I've identified this as a resource group creation with subnets.
       This routes to: tf-core-it-infra--azure-coreit-infra
```

#### Step 4: Collect Application Acronym
**What**: Ask for application acronym and other naming inputs
**Required**: App acronym (2-5 chars), environment specifics
**Why**: Used in all resource naming conventions

**Example Dialog**:
```
Agent: What is the application acronym for this workload?
User: ANALYTICS
Agent: Is this for production or non-production?
User: Non-production
```

### Phase 2: Optional Subnet Details (Step 4a-4c)

#### Step 4a: Subnet Details (if applicable)
**When**: Only if subnet creation is requested
**Collect**:
- Subscription ID
- Resource group
- Subnet name
- Address prefix (optional, can auto-allocate)
- Region
- Delegations
- Service endpoints

**Example Dialog**:
```
Agent: I need subnet details. What subscription ID should I target?
User: sub-0123-4567
Agent: Which resource group?
User: rg-core-networking-np-01
```

#### Step 4b: Environment Mapping Confirmation (if applicable)
**When**: If subnet creation with new naming
**Map**: Folder path vs file name environment codes
**Confirm**: Full file name pattern

**Example Dialog**:
```
Agent: For non-prod, I'll use:
       - Folder: np
       - File: np
       - Full name: azure-rg-analytics-np-01.tf
       Is this correct?
User: Yes
```

#### Step 4c: IP Address Discovery (if applicable)
**When**: If subnet creation is requested
**Process**:
1. Identify service domain (from analytics → "analytics")
2. Fetch IPADDR file (non-prod → IPADDR-nonproduction.md)
3. Show available ranges
4. Propose /28 block
5. Get user confirmation

**Example Dialog**:
```
Agent: Fetching IP addresses from IPADDR-nonproduction.md...
       Found analytics domain.
       Available ranges: 10.100.0.0/24
       Proposing: 10.100.0.0/28
       Is this acceptable?
User: Yes, use it
```

### Phase 3: Branch & Authentication (Steps 6-9)

#### Step 6: Branch Naming
**What**: Create or confirm branch name
**Pattern**: `branch/YYYYMMDD-JIRAID-appacronym-environment-resource-type-details`
**Why**: Standardized branch names for tracking and automation

**Example**:
```
Agent: Branch name will be:
       branch/20260513-JIRAID001-analytics-np-rg-subnet-creation
       Proceed?
User: Yes
```

#### Step 7: Request Azure Authentication
**What**: Ask user to authenticate with Azure CLI
**Command**: `az login`
**Why**: Enables live resource discovery

**Example Dialog**:
```
Agent: To discover your subscriptions and resource groups,
       please run: az login
       Have you authenticated?
User: Yes, I just ran az login
```

#### Step 8: Discover Resources (if authenticated)
**What**: List subscriptions and resource groups
**Display**: Table format with IDs and names
**Why**: User selects exact target resource

**Example Output**:
```
Agent: Here are your Azure subscriptions:

Name                          ID
----                          --
Production                    sub-prod-123
Non-Production                sub-nonprod-456
Development                   sub-dev-789

Which subscription for this workload?
```

#### Step 9: Manual Input (if not authenticated)
**What**: Ask for manual subscription/resource group path
**Requirement**: Must include environment and folder path
**Why**: Allows continuation without live access

**Example Dialog**:
```
Agent: Azure CLI not authenticated. 
       Provide the target folder path in the GitHub repo:
User: root/non-prod/analytics/myworkload/rg-analytics-np-01
```

### Phase 4: Validation & Selection (Steps 10-14)

#### Step 10: Validate Subscription
**What**: Verify subscription matches environment type
**Check**:
- Commercial subscriptions in standard Azure
- Government subscriptions in Government Cloud
**Why**: Prevents deployment to wrong cloud

**Example**:
```
Agent: Validating Non-Production subscription...
       ✓ Verified in standard Azure Cloud
       Proceeding...
```

#### Step 11: Identify Workload Tier
**What**: Ask or determine if prod or non-prod
**Collect**: Environment mapping preferences
**Why**: Affects folder structure and naming

**Example Dialog**:
```
Agent: Is this workload production or non-production?
User: Non-production
Agent: Will use 'np' in paths and 'np' in file names.
```

#### Step 12: Show/Gather Service Domain
**What**: List available service domain RGs or ask for new one
**Try**: Show existing patterns first
**Fallback**: Ask user for service domain name
**Why**: Ensures consistency with existing structure

**Example Dialog**:
```
Agent: Existing service domain RGs in this subscription:
       - rg-core-networking-np-01
       - rg-database-np-01
       
       Which service domain for your workload, or new one?
User: analytics (new)
```

#### Step 13: Confirm Target Path
**What**: Show full target path before making changes
**Display**: Complete folder and file structure
**Confirmation**: Get explicit user approval
**Why**: Prevents mistakes in the wrong location

**Example**:
```
Agent: Full target path will be:
       root/non-prod/analytics/analytics-analytics/rg-analytics-np-01/
       
       Files will be created in:
       resources/main.tf
       resources/variables.tf
       resources/terraform.tfvars
       resources/terragrunt.hcl
       
       Proceed?
User: Yes
```

#### Step 14: Gather Remaining Inputs
**What**: Ask for any remaining configuration
**Examples**:
- CIDR blocks
- Region preferences
- Tagging strategy
- Budget limits
**Why**: Needed for complete Terraform configuration

**Example Dialog**:
```
Agent: What Azure regions should this cover?
User: eastus, eastus2
Agent: Any budget limit for this resource group?
User: $5000/month
```

### Phase 5: Repository & Implementation (Steps 15-19)

#### Step 15: Search for Repository
**What**: Look for cloned repo in workspace
**Action**: If not found, ask user if they want to clone
**Why**: Avoids auto-cloning; respects user's local setup

**Example Dialog**:
```
Agent: Searching for tf-core-it-infra--azure-coreit-infra...
       Not found locally.
       
       Clone this repository to proceed?
User: Yes, clone it
Agent: Cloning... [progress]
       ✓ Clone complete
```

#### Step 16: Inspect Patterns
**What**: Look for similar existing resources
**Search**: In target repo and modules repo
**Purpose**: Find patterns to match for consistency
**Why**: Ensures new code matches existing standards

**Example**:
```
Agent: Analyzing existing patterns...
       Found similar RG in: root/non-prod/database/rg-database-np-01
       Using same folder structure and variables pattern
       ✓ Pattern identified
```

#### Step 17: Create/Switch to Branch
**What**: Create new branch in target repo
**Branch**: From pattern `branch/YYYYMMDD-JIRAID-...`
**Action**: Checkout the new branch
**Why**: Keeps changes isolated for PR review

**Example**:
```
Agent: Creating branch: branch/20260513-JIRAID001-analytics-np-rg-subnet
       ✓ Branch created
       ✓ Switched to new branch
```

#### Step 18: Implement Terraform Code
**What**: Create/edit Terraform files
**Scope**: Smallest practical diff
**Files**: main.tf, variables.tf, terraform.tfvars, terragrunt.hcl
**Why**: Implements actual infrastructure as code

**Example Output**:
```
Agent: Creating Terraform files...
       [+] resources/main.tf (125 lines)
       [+] resources/variables.tf (45 lines)
       [+] resources/terraform.tfvars (20 lines)
       [+] resources/terragrunt.hcl (15 lines)
       ✓ Files created
```

#### Step 19: Validate Implementation
**What**: Run safe Terraform checks
**Commands**:
- `terraform fmt` - Format code
- `terraform validate` - Check syntax
**Why**: Catches errors before submission

**Example Output**:
```
Agent: Running validation checks...
       ✓ terraform fmt passed
       ✓ terraform validate passed
       
       No errors found.
```

### Phase 6: Completion (Step 20)

#### Step 20: Summarize & Next Steps
**What**: Provide final summary and instructions
**Report**:
- What was changed
- Repository used
- Branch created
- Files modified
- Validation status
- Next user actions needed
**Why**: Prepares user for next phase (review/merge)

**Example Summary**:
```
Agent: ===== SUMMARY =====

CREATED: Azure Resource Group with Subnets

Repository: tf-core-it-infra--azure-coreit-infra
Branch: branch/20260513-JIRAID001-analytics-np-rg-subnet
Subscription: Non-Production (sub-nonprod-456)
Resource Group: rg-analytics-np-01

Files Changed:
  [+] root/non-prod/analytics/rg-analytics-np-01/resources/main.tf
  [+] root/non-prod/analytics/rg-analytics-np-01/resources/variables.tf
  [+] root/non-prod/analytics/rg-analytics-np-01/resources/terraform.tfvars
  [+] root/non-prod/analytics/rg-analytics-np-01/resources/terragrunt.hcl

Validation: ✓ Passed

Next Steps:
1. Review the code in the branch
2. Create a pull request for review
3. Once approved, merge to main
4. Run: terraform init && terraform plan (in CI/CD)
5. Run: terraform apply (when ready to deploy)

Branch ready for PR: https://github.com/CenturyLink/...
```

## Tips for Users

### During Workflow
- Have Azure CLI ready before starting
- Know your subscription and resource group names
- Have the application acronym available
- Be ready to answer questions about environment (prod/non-prod)
- Know which regions you need

### After Completion
- Review the generated Terraform code
- Check naming conventions match your standards
- Verify CIDR allocations
- Test with `terraform plan` before applying
- Create PR for code review before merge

## Troubleshooting

### "Not authenticated with Azure CLI"
→ Run `az login` and re-run the agent

### "Repository not found"
→ Agent will ask to clone; confirm and wait for completion

### "terraform validate failed"
→ Agent will show error; fix and re-run validation

### "Wrong subscription selected"
→ Start over with correct subscription in step 8

### "Path already exists"
→ Choose different service domain or app acronym

---

**More Help**: See other docs in this folder or the main README.md
