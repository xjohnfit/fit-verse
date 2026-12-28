# Contributing to FitVerse

FitVerse is a personal project, and I plan its work in the [roadmap](docs/roadmap.md). Bug reports and ideas are welcome. Please open an issue before writing code, so we can agree on the change first.

## Issues

Use the [bug or feature template](https://github.com/xjohnfit/fit-verse/issues/new/choose). A bug report needs the steps to reproduce it, what you expected and what happened.

**Found a security problem?** Don't open a public issue. Use [Report a vulnerability](https://github.com/xjohnfit/fit-verse/security/advisories/new) instead, which is private.

## Making a change

1. Set up the project with the [README](README.md#local-setup).
2. Create a branch from an up-to-date `main`, named after the issue: `28-track-event`. If you don't have write access, do this in a fork.
3. Make small commits. Start each subject with a verb ("Add rate limits"), keep it under 72 characters, and use the body to say why.
4. Run the [checks](README.md#checks) for each app you touched. A bug fix starts with a test that reproduces the bug.
5. Open a pull request, fill in the template, and link the issue with `Closes #28`.

CI must pass before a pull request can be merged. Pull requests are squash-merged, and merging doesn't deploy.

## Code

- Match the file you're editing: mostly 4-space indent and single quotes.
- The web and mobile apps each have their own copy of the API code, so mirror any API change in both.
- Update the docs in the same pull request.
