# DOCX to JSON Converter Guide

## Overview

The **DOCX to JSON Converter** (`docx-to-json-converter.js`) extracts infrastructure requirements from Detailed Design Documents and converts them into structured JSON format that can be consumed by the Azure Terraform Provisioning Agent.

## Installation

Dependencies are already installed via `npm install`. The converter uses:
- **mammoth** - For reading DOCX files
- **ajv** - For JSON schema validation

## Usage

### Command Line

```bash
node docx-to-json-converter.js <input.docx> [output.json]
npm run convert-docx <input.docx> [output.json]
```

### Examples

```bash
# Convert and use default output name (input.json)
node docx-to-json-converter.js design.docx

# Convert with specific output name
node docx-to-json-converter.js design.docx output.json

# Using npm script
npm run convert-docx design.docx
npm run convert-docx design.docx output.json
```

## What Gets Extracted

The converter identifies and extracts the following from your DOCX:

| Field | Description | Example |
|-------|-------------|---------|
| **Environment** | Azure Commercial or Government | Azure Commercial |
| **Application Name** | Name of the application | Clean Deployment Strategy |
| **Application Acronym** | Short code for app | NSTS, FWBM |
| **Subscription** | Azure subscription details | Subscription ID, Name |
| **Resource Group** | Target resource group | rg-myapp-np-01 |
| **VNet** | Virtual network name & address space | 10.0.0.0/16 |
| **Subnets** | Subnet configurations | Name, CIDR, Region |
| **Infrastructure Type** | What's being created | compute, storage, database, etc. |

## Output Format

The converter creates a JSON file with this structure:

```json
{
  "metadata": {
    "documentName": "design.docx",
    "environment": "Azure Commercial",
    "version": "1.0",
    "author": "",
    "date": "2026-06-04"
  },
  "infrastructure": {
    "type": "other",
    "description": "",
    "resources": []
  },
  "azure": {
    "environment": "non-prod",
    "subscription": {
      "id": "",
      "name": ""
    },
    "resourceGroup": {
      "name": "",
      "location": ""
    }
  },
  "application": {
    "acronym": "",
    "name": "",
    "domain": ""
  },
  "networking": {
    "vnet": {
      "name": "",
      "addressSpace": ""
    },
    "subnets": []
  },
  "gitBranch": {
    "pattern": "branch/YYYYMMDD-JIRAID-{appacronym}-{env}-{resource-type}-{details}",
    "example": "branch/20260604-JIRAID-APP-np-subnet-vpc"
  },
  "notes": "Extracted from: design.docx\nPlease verify all extracted values..."
}
```

## How It Works

### 1. **Extraction Phase**
   - Reads DOCX file using `mammoth` library
   - Extracts all text content and structure
   - Captures paragraphs, tables, and headings

### 2. **Parsing Phase**
   - Analyzes extracted text for keywords
   - Looks for infrastructure-related terms
   - Maps content to output fields
   - Uses keyword matching (resource group, subscription, vnet, etc.)

### 3. **Structuring Phase**
   - Organizes parsed data into JSON schema
   - Groups related fields (metadata, azure, networking)
   - Generates example git branch name
   - Adds validation notes

### 4. **Validation Phase**
   - Validates output against JSON schema
   - Reports any missing required fields
   - Flags incomplete or empty fields

## Next Steps

After conversion:

1. **Review the JSON file**
   - Check if extraction was accurate
   - Verify application name, acronym, environment

2. **Fill Missing Fields**
   - `azure.subscription.id` - Get from Azure Portal
   - `azure.resourceGroup.location` - Specify region
   - `application.acronym` - Standard abbreviation
   - `infrastructure.type` - Choose from list (compute, storage, etc.)
   - `infrastructure.description` - What's being created

3. **Pass to Agent**
   - Save the completed JSON
   - Use with Azure Terraform Provisioning Agent
   - Agent will guide implementation

## Supported Infrastructure Types

- `management-group` - Azure Management Group
- `resource-group` - Azure Resource Group
- `vnet` - Virtual Network
- `subnet` - Subnet
- `compute` - VMs, App Service, AKS, etc.
- `database` - SQL, CosmosDB, etc.
- `storage` - Storage Accounts, Blobs
- `networking` - NSGs, Load Balancers
- `security` - Key Vault, App Config
- `monitoring` - App Insights, Log Analytics
- `analytics` - Synapse, Data Lake
- `other` - Anything not listed above

## Troubleshooting

### "File not found"
**Solution**: Verify the path to your DOCX file:
```bash
# Use full path
node docx-to-json-converter.js "C:\path\to\design.docx"
```

### "Mammoth module not found"
**Solution**: Install dependencies:
```bash
npm install
```

### "Extraction didn't capture my fields"
**Solution**: The converter uses keyword matching. Ensure your DOCX has clear section headers like:
- "Resource Group" or "Resource Groups"
- "Subscription"
- "Virtual Network" or "VNet"
- "Application Name"

### "Invalid JSON output"
**Solution**: Manually edit the generated JSON file:
1. Open with a JSON editor
2. Check for syntax errors
3. Add missing required fields

## Advanced Usage

### Use as Node Module

```javascript
const converter = require('./docx-to-json-converter');

// Convert file
const outputPath = await converter.convertDocxToJson('design.docx', 'output.json');

// Or parse and validate separately
const parsed = converter.parseTextContent(rawText);
const design = converter.createDesignDocument(parsed, 'design.docx');
const validation = converter.validateDesignDocument(design);

if (validation.valid) {
  console.log('✅ Valid design document');
} else {
  console.log('❌ Validation errors:', validation.errors);
}
```

## Schema Reference

All generated JSON files are validated against the `DESIGN_DOCUMENT_SCHEMA`. Required fields:
- `metadata.documentName`
- `metadata.environment` (must be "Azure Commercial" or "Azure Government")
- `infrastructure.type` (must be one of the supported types)
- `azure.environment` (must be "prod" or "non-prod")

## Tips for Best Results

1. **Clear Structure in DOCX**
   - Use consistent section headers
   - Group related information together
   - Use tables for configuration details

2. **Complete Information**
   - Include all subscription and resource group details
   - Specify environment (prod/non-prod)
   - Provide application naming

3. **Review & Edit**
   - Manual review is essential
   - The converter is a starting point
   - Correct any misidentified fields
   - Fill in missing details

## Support

For issues or questions:
1. Check the generated JSON output
2. Review the extracted text in `rawContent` field
3. Verify DOCX structure matches expected format
4. Contact the Azure Terraform team

---

**Version**: 1.0  
**Last Updated**: June 2026
