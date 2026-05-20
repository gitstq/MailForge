# Contributing to MailForge 🤝

Thank you for your interest in contributing to MailForge! This guide outlines the process for contributing to the project.

## Development Setup

### Prerequisites
- Node.js >= 16.0.0
- npm >= 7.0.0

### Steps

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/MailForge.git
   cd MailForge
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Build the project**
   ```bash
   npm run build
   ```
5. **Run tests**
   ```bash
   npm test
   ```

## Making Changes

### Branch Naming
- Feature: `feat/your-feature-name`
- Bug fix: `fix/your-bug-fix`
- Documentation: `docs/your-doc-change`

### Commit Messages
Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:
- `feat: add new block type`
- `fix: resolve export issue with columns`
- `docs: update README`
- `refactor: improve engine performance`
- `test: add unit tests for preset templates`

### Code Standards
- TypeScript strict mode enabled
- No unused variables or imports
- All public APIs must have JSDoc comments
- All new features must include unit tests

## Pull Request Process

1. Create a feature branch from `main`
2. Make your changes with clear commit messages
3. Ensure all tests pass (`npm test`)
4. Ensure build succeeds (`npm run build`)
5. Submit your PR with a clear description

## Reporting Issues

When reporting issues, please include:
- Node.js version
- Operating system
- Minimal reproduction code
- Expected vs actual behavior

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
