#!/usr/bin/env node

/**
 * Azure Terraform Agent - DOCX to JSON Converter
 * 
 * Converts Detailed Design Documents (DOCX) to structured JSON format
 * that can be consumed by the Azure Terraform Provisioning Agent.
 * 
 * Usage:
 *   node docx-to-json-converter.js <input.docx> [output.json]
 *   npm run convert-docx <input.docx> [output.json]
 */

const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');
const Ajv = require('ajv');

const ajv = new Ajv();

/**
 * JSON Schema for validated design document output
 */
const DESIGN_DOCUMENT_SCHEMA = {
  type: 'object',
  properties: {
    metadata: {
      type: 'object',
      properties: {
        documentName: { type: 'string' },
        version: { type: 'string' },
        author: { type: 'string' },
        date: { type: 'string' },
        environment: { type: 'string', enum: ['Azure Commercial', 'Azure Government'] }
      },
      required: ['documentName', 'environment']
    },
    infrastructure: {
      type: 'object',
      properties: {
        type: { type: 'string' },
        description: { type: 'string' },
        resources: {
          type: 'array',
          items: { type: 'object' }
        }
      }
    },
    azure: {
      type: 'object',
      properties: {
        environment: { type: 'string', enum: ['prod', 'non-prod'] }
      }
    },
    application: { type: 'object' },
    networking: { type: 'object' },
    gitBranch: { type: 'object' },
    notes: { type: 'string' }
  }
};

/**
 * Extract text and structure from DOCX using Mammoth
 */
async function extractDocxContent(filePath) {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    return {
      text: result.value,
      messages: result.messages || []
    };
  } catch (error) {
    throw new Error(`Failed to read DOCX file: ${error.message}`);
  }
}

/**
 * Parse extracted text to identify key infrastructure details
 */
function parseTextContent(text) {
  const lines = text.split('\n').filter(line => line.trim());
  
  const design = {
    documentName: '',
    environment: 'Azure Commercial',
    version: '1.0',
    author: '',
    date: new Date().toISOString().split('T')[0],
    infrastructureType: 'other',
    infrastructureDescription: '',
    subscriptionId: '',
    subscriptionName: '',
    resourceGroupName: '',
    resourceGroupLocation: '',
    applicationAcronym: '',
    applicationName: '',
    serviceDomain: '',
    workloadEnvironment: 'non-prod',
    vnetName: '',
    vnetAddressSpace: '',
    subnets: [],
    rawContent: lines.slice(0, 50)
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    if (line.includes('resource group') && lines[i + 1]) {
      design.resourceGroupName = lines[i + 1].trim();
    }
    if (line.includes('subscription')) {
      design.subscriptionName = lines[i + 1]?.trim() || '';
    }
    if (line.includes('application') || line.includes('app name')) {
      design.applicationName = lines[i + 1]?.trim() || '';
    }
    if (line.includes('environment') && !line.includes('azure')) {
      const env = lines[i + 1]?.toLowerCase() || '';
      design.workloadEnvironment = env.includes('prod') ? 'prod' : 'non-prod';
    }
    if (line.includes('vnet') || line.includes('virtual network')) {
      design.vnetName = lines[i + 1]?.trim() || '';
    }
    if (line.includes('address space') || line.includes('cidr')) {
      design.vnetAddressSpace = lines[i + 1]?.trim() || '';
    }
  }

  return design;
}

/**
 * Convert parsed content to structured design document
 */
function createDesignDocument(parsed, fileName) {
  const design = {
    metadata: {
      documentName: fileName,
      environment: parsed.environment,
      version: parsed.version,
      author: parsed.author,
      date: parsed.date
    },
    infrastructure: {
      type: parsed.infrastructureType,
      description: parsed.infrastructureDescription,
      resources: []
    },
    azure: {
      environment: parsed.workloadEnvironment,
      subscription: {
        id: parsed.subscriptionId,
        name: parsed.subscriptionName
      },
      resourceGroup: {
        name: parsed.resourceGroupName,
        location: parsed.resourceGroupLocation
      }
    },
    application: {
      acronym: parsed.applicationAcronym,
      name: parsed.applicationName,
      domain: parsed.serviceDomain
    },
    networking: {
      vnet: {
        name: parsed.vnetName,
        addressSpace: parsed.vnetAddressSpace
      },
      subnets: parsed.subnets
    },
    gitBranch: {
      pattern: 'branch/YYYYMMDD-JIRAID-{appacronym}-{env}-{resource-type}-{details}',
      example: `branch/${new Date().toISOString().split('T')[0].replace(/-/g, '')}-JIRAID-${parsed.applicationAcronym || 'APP'}-${parsed.workloadEnvironment}-resource-details`
    },
    notes: `Extracted from: ${fileName}\nPlease verify all extracted values and manually fill in missing details.`
  };

  return design;
}

/**
 * Validate design document against schema
 */
function validateDesignDocument(design) {
  const validate = ajv.compile(DESIGN_DOCUMENT_SCHEMA);
  const valid = validate(design);

  if (!valid) {
    return {
      valid: false,
      errors: validate.errors.map(err => ({
        path: err.instancePath,
        message: err.message
      }))
    };
  }

  return { valid: true, errors: [] };
}

/**
 * Main converter function
 */
async function convertDocxToJson(inputPath, outputPath) {
  console.log(`\n🔄 Azure Terraform Agent - DOCX to JSON Converter`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`📄 Input:  ${inputPath}`);
  
  if (!fs.existsSync(inputPath)) {
    console.error(`\n❌ Error: File not found: ${inputPath}`);
    process.exit(1);
  }

  try {
    console.log(`📖 Reading DOCX content...`);
    const rawContent = await extractDocxContent(inputPath);

    if (rawContent.messages.length > 0) {
      console.log(`⚠️  Extraction notes:`);
      rawContent.messages.forEach(msg => console.log(`   - ${msg}`));
    }

    console.log(`🔍 Parsing design document...`);
    const parsed = parseTextContent(rawContent.text);

    console.log(`📋 Creating structured document...`);
    const design = createDesignDocument(parsed, path.basename(inputPath));

    console.log(`✅ Validating against schema...`);
    const validation = validateDesignDocument(design);

    if (!validation.valid) {
      console.log(`⚠️  Schema validation notes:`);
      validation.errors.forEach(err => {
        console.log(`   - ${err.path || 'root'}: ${err.message}`);
      });
    }

    const output = outputPath || inputPath.replace('.docx', '.json');
    fs.writeFileSync(output, JSON.stringify(design, null, 2));

    console.log(`\n✨ Conversion complete!`);
    console.log(`📄 Output: ${output}`);
    console.log(`\n📋 Next steps:`);
    console.log(`   1. Review the generated JSON file`);
    console.log(`   2. Verify all extracted values are correct`);
    console.log(`   3. Fill in any missing fields (marked with empty strings)`);
    console.log(`   4. Pass the JSON to the Azure Terraform Agent\n`);

    return output;
  } catch (error) {
    console.error(`\n❌ Conversion failed: ${error.message}`);
    process.exit(1);
  }
}

/**
 * CLI Entry Point
 */
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║   Azure Terraform Agent - DOCX to JSON Converter                ║
╚════════════════════════════════════════════════════════════════╝

Usage:
  node docx-to-json-converter.js <input.docx> [output.json]

Examples:
  node docx-to-json-converter.js design.docx
  node docx-to-json-converter.js design.docx output.json
  npm run convert-docx design.docx

Description:
  Extracts infrastructure requirements from Detailed Design Documents
  (DOCX) and converts them to structured JSON.

What it extracts:
  • Environment (Azure Commercial / Government)
  • Application details (name, acronym, domain)
  • Azure resources (subscription, resource group)
  • Networking (vnet, subnets, address spaces)
  • Infrastructure types

Output:
  A JSON file ready to be reviewed and completed before passing
  to the agent.
    `);
    process.exit(0);
  }

  const inputPath = args[0];
  const outputPath = args[1];

  convertDocxToJson(inputPath, outputPath);
}

module.exports = {
  convertDocxToJson,
  parseTextContent,
  createDesignDocument,
  validateDesignDocument,
  DESIGN_DOCUMENT_SCHEMA
};
