# Contributing to Nazar

Thanks for your interest in contributing to Nazar! This document outlines the process for contributing code.

## Branching

Nazar's default branch is `nazar`. Open pull requests against it.

## Submitting a Pull Request

1. Fork the repository and create your branch from `nazar`:
   ```bash
   git checkout nazar
   git pull origin nazar
   git checkout -b my-feature
   ```
2. Make your changes. Keep PRs focused — one logical change per PR.
3. Ensure the project builds and lints cleanly:
   ```bash
   pnpm install
   pnpm build
   pnpm lint
   pnpm test
   ```
4. Push your branch and open a pull request against the `nazar` branch.
5. Fill in the PR description with what changed and why. Link any related issues.

## Reporting Issues

- Search [existing issues](https://github.com/AbhishekKansariwala/nazar/issues) before opening a new one.
- For bugs, include reproduction steps, expected vs. actual behavior, and your environment (Nazar version, database, browser).
- For feature requests, describe the use case before the proposed solution.

## Development Setup

See the [README](./README.md) for instructions on installing dependencies, configuring the database, and running Nazar locally.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
