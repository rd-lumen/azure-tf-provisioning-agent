# Quick Start Index

## For Team Members (First Time)

1. **Start Here**: [INSTALLATION.md](INSTALLATION.md)
   - Prerequisites checklist
   - Step-by-step setup
   - Verification steps

2. **Common Tasks**: [PROMPTS.md](PROMPTS.md)
   - Copy-paste prompt examples
   - Resource group, subnet, workload examples
   - Design document workflows

3. **Full Overview**: [README.md](README.md)
   - Features and capabilities
   - Routing logic and naming conventions
   - Team deployment checklist

## For DOCX Users

1. **Convert Your Document**: [DOCX-CONVERTER.md](DOCX-CONVERTER.md)
   ```bash
   node docx-to-json-converter.js your-design.docx
   ```

2. **Use With Agent**: [PROMPTS.md - Using Design Documents](PROMPTS.md#scenario-4-using-design-documents)
   - Share JSON with agent
   - Agent implements Terraform
   - Review and validate

## For Architects/Leads

1. **Agent Specification**: [azure-terraform-provisioning.agent.md](azure-terraform-provisioning.agent.md)
   - Complete 20-step workflow
   - All constraints and rules
   - Integration points

2. **Deployment**: [README.md - Team Deployment Checklist](README.md#team-deployment-checklist)
   - Rollout steps
   - Training plan
   - Support setup

## For Troubleshooting

- **Installation issues**: [INSTALLATION.md - Troubleshooting](INSTALLATION.md#common-setup-issues--troubleshooting)
- **DOCX conversion**: [DOCX-CONVERTER.md - Troubleshooting](DOCX-CONVERTER.md#troubleshooting)
- **Agent usage**: [README.md - Common Issues](README.md#common-issues--troubleshooting)
- **Prompts help**: [PROMPTS.md - Troubleshooting Prompts](PROMPTS.md#troubleshooting-prompts)

## File Summary

| File | Size | Purpose |
|------|------|---------|
| [README.md](README.md) | 16.7 KB | Main overview & features |
| [INSTALLATION.md](INSTALLATION.md) | 9.7 KB | Team setup guide |
| [PROMPTS.md](PROMPTS.md) | 11.3 KB | Common scenarios & examples |
| [DOCX-CONVERTER.md](DOCX-CONVERTER.md) | 6.8 KB | DOCX to JSON conversion |
| [azure-terraform-provisioning.agent.md](azure-terraform-provisioning.agent.md) | 15.1 KB | Complete agent spec |
| [azure-terraform-agent-spec.md](azure-terraform-agent-spec.md) | 8.7 KB | Agent configuration |
| [QUICKSTART.md](QUICKSTART.md) | 7.1 KB | Quick reference |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 7.4 KB | Contribution guidelines |

## Quick Commands

```bash
# Setup
npm install

# Convert DOCX to JSON
npm run convert-docx your-design.docx

# Get help
node docx-to-json-converter.js
cat INSTALLATION.md
cat PROMPTS.md
```

## Key Features

✅ **DOCX to Terraform** - Convert design documents to infrastructure code  
✅ **Guided Workflow** - 20-step process ensures nothing is missed  
✅ **Smart Routing** - Automatically routes to correct repository  
✅ **Naming Conventions** - Enforces CenturyLink standards  
✅ **IP Management** - Automatic subnet allocation  
✅ **Validation** - Built-in Terraform validation  
✅ **Team Ready** - Complete documentation and examples  

## Support

- 📖 Read documentation for your use case
- 💬 Use prompts from PROMPTS.md
- 🔧 Check troubleshooting sections
- 👥 Contact infrastructure team for access issues

---

**Version**: 1.0  
**Updated**: June 2026  
**Status**: Production Ready ✅
