# Contributing to Azure Terraform Provisioning Agent

Thank you for your interest in improving the Azure Terraform Provisioning Agent! This document provides guidelines for contributing.

## Code of Conduct

Please be respectful and professional in all interactions. We are committed to providing a welcoming and inclusive environment.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR-USERNAME/azure-tf-agent.git
   cd azure-tf-agent
   ```
3. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Types of Contributions

### Bug Reports
Found a bug? Please report it by opening an issue with:
- **Title**: Clear, concise description
- **Description**: What happened and what you expected
- **Steps to Reproduce**: How to trigger the issue
- **Environment**: Agent version, Azure CLI version, Terraform version
- **Attachments**: Error logs, screenshots if relevant

### Feature Requests
Have an idea? Open an issue with:
- **Title**: Feature summary
- **Description**: What you want to achieve
- **Use Case**: Why this is needed
- **Proposed Solution**: How you'd implement it (if you have ideas)

### Documentation Updates
Help improve our docs:
- Fix typos or clarify explanations
- Add examples or workflows
- Improve organization or navigation
- Translate to other languages

### Agent Logic Improvements
Enhancements to the agent specification:
- Better routing logic
- Additional constraints or validations
- Improved workflow steps
- New infrastructure types supported

### Code/Configuration Changes
Improvements to helper files:
- Better `.gitignore` patterns
- Enhanced `LICENSE` terms
- Improved project structure

## Style Guidelines

### Markdown
- Use clear, concise language
- Include code blocks with language identifiers
- Use consistent heading levels
- Add table of contents for long documents

### YAML/Configuration
- Use 2-space indentation
- Follow CenturyLink conventions
- Comment complex configurations
- Keep lines under 120 characters

### Agent Specification
- Maintain numbered workflow steps
- Use consistent terminology
- Include concrete examples
- Keep constraints clear and specific

## Submission Process

1. **Make your changes** on your feature branch
2. **Test thoroughly**:
   - Review the specification for consistency
   - Ensure examples are accurate
   - Verify links and references work
   - Check formatting and grammar
3. **Commit with clear messages**:
   ```bash
   git commit -m "Brief description of change"
   ```
   Follow [conventional commits](https://www.conventionalcommits.org/):
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation
   - `refactor:` for code restructuring
   - `test:` for test updates
4. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open a Pull Request**:
   - Reference any related issues
   - Describe your changes clearly
   - Link to relevant discussions
   - Request reviews from maintainers

## Pull Request Guidelines

### Before Submitting
- ✅ Verify changes are focused and relevant
- ✅ Check for typos and formatting issues
- ✅ Ensure documentation is updated
- ✅ Add examples if appropriate
- ✅ Test any Terraform code snippets
- ✅ Verify links and references

### PR Description Template
```markdown
## Description
Brief explanation of what this PR does

## Related Issues
Closes #123
Related to #456

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation
- [ ] Workflow improvement
- [ ] Other (please describe)

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
How to verify the changes work correctly

## Additional Notes
Any other context or important information
```

### Review Process
- At least one maintainer will review your PR
- Feedback will be provided inline
- Discuss any questions or suggestions
- Make requested changes by pushing to the same branch
- Once approved, a maintainer will merge your PR

## Review Criteria

We look for:
- ✅ Accuracy and completeness
- ✅ Consistency with existing patterns
- ✅ Clear, helpful language
- ✅ Proper formatting and structure
- ✅ No breaking changes (without discussion)
- ✅ Alignment with CenturyLink standards

## Development Workflow

### Adding a New Feature
1. Create an issue describing the feature
2. Get feedback before starting large changes
3. Create a feature branch
4. Make incremental, focused commits
5. Include examples and documentation
6. Submit PR with clear description

### Fixing a Bug
1. Create an issue with reproduction steps
2. Create a bugfix branch
3. Fix the issue with minimal changes
4. Add a test case if applicable
5. Document the fix
6. Submit PR with issue reference

### Improving Documentation
1. Identify the area to improve
2. Create a documentation branch
3. Make clear, structured changes
4. Add examples where helpful
5. Verify all links and references
6. Submit PR with rationale

## Commit Messages

Write clear, descriptive commit messages:

**Good**:
```
feat: Add support for Azure Government Cloud routing

- Add environment validation for Government Cloud subscriptions
- Update routing logic to handle AzureGovernmentCloud
- Add examples for Government Cloud workflows
```

**Avoid**:
```
update
fix stuff
changes
```

## Documentation Standards

### For Agent Specification Changes
- Use numbered steps for workflows
- Include specific examples
- Document all constraints
- Explain routing decisions
- Provide sample commands

### For README/Guides
- Start with an overview
- Include prerequisites
- Add step-by-step instructions
- Include examples
- Link to related resources
- Add troubleshooting section

### For Code Comments
- Explain the "why", not the "what"
- Keep comments up-to-date
- Use proper grammar
- Keep lines under 80 characters

## Testing

While we don't have automated tests yet, please manually verify:

- ✅ Agent specification is internally consistent
- ✅ Workflow steps make logical sense
- ✅ Examples are accurate and complete
- ✅ Links and references work
- ✅ Naming conventions are applied correctly
- ✅ Markdown renders properly
- ✅ Code blocks highlight correctly

## Performance Considerations

When suggesting changes:
- Keep the agent responsive
- Minimize API calls
- Cache discovery results when possible
- Optimize workflow steps
- Avoid redundant validations

## Security

If you discover a security vulnerability:
- **Do NOT** open a public issue
- **Do NOT** commit security-sensitive information
- **Email** the maintainers privately
- Include: vulnerability details, impact, and suggested fix
- Allow time for patch before disclosure

## Getting Help

- 📖 Read [docs/](docs/) for detailed guides
- 💬 Open an issue for questions
- 👥 Check existing issues and PRs
- 📧 Contact maintainers for complex questions

## Licensing

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- Release notes for significant changes
- README contributors section
- GitHub contributors page

Thank you for contributing! 🎉

---

**Questions?** Open an issue or contact the maintainers.
