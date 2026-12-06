# GitHub Activity CLI

A small command-line tool that looks up a GitHub user's recent public activity and prints a short summary in your terminal.

Project brief: [GitHub User Activity](https://roadmap.sh/projects/github-user-activity)

## Requirements

- Node.js 18 or newer (the script uses the built-in `fetch` API)
- An internet connection

There are no package dependencies to install.

## Usage

From the project directory, run:

```sh
node activity.js <github-username>
```

For example:

```sh
node activity.js octocat
```

The CLI prints up to the four most recent events returned by GitHub's public user events API. Pushes, stars, and issue activity receive a short description; other event types are printed by name with their repository.

## Errors and empty results

- If you omit the username, the CLI asks you to enter one.
- If GitHub returns no public events, the CLI reports that no activity was found.
- HTTP or network errors are printed to the terminal.

The GitHub API may return no events for users who have no recent public activity. This tool does not access private activity or require a personal access token.

## Project files

- `activity.js` — CLI entry point and GitHub API request/event formatting.
- `README.md` — setup and usage instructions.
