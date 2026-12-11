# Contributing

We want this community to be friendly and respectful to each other. Please follow it in all your interactions with the project.

## Development workflow

From the repository root, use the Node 22 version in `.tool-versions` and Yarn Classic 1.22.22 to install the locked dependencies and build the example against the current checkout. To run it on an iOS simulator with Xcode and CocoaPods installed:

```sh
yarn bootstrap
yarn example build:ios
(cd example && pod install --project-directory=ios)
yarn example ios --no-packager
```

Tap **Open Color Picker**, select a color and tap the close button. The swatch shows the selected color. After editing the library in `src/` or `ios/`, rerun these commands to refresh the packed copy, bundle and native app.

For interactive JavaScript development, run `yarn example start` in a separate terminal, then `yarn example ios`. To inspect the iOS build in Xcode, open `example/ios/Example.xcworkspace`. Make source changes in the library checkout; the files under Development Pods point to the generated package.

The Android example can be built with `yarn example build:android` and launched with `yarn example android`. The color picker is available on iOS.

Make sure your code passes TypeScript and Biome. Run the following to verify:

```sh
yarn typescript
yarn lint
```

To apply lint fixes, run the following:

```sh
yarn lint:fix
```

Remember to add tests for your change if possible. Run the unit tests by:

```sh
yarn test
```

### Commit message convention

We follow the [conventional commits specification](https://www.conventionalcommits.org/en) for our commit messages:

- `fix`: bug fixes, e.g. fix crash due to deprecated method.
- `feat`: new features, e.g. add new method to the module.
- `refactor`: code refactor, e.g. migrate from class components to hooks.
- `docs`: changes into documentation, e.g. add usage example for the module..
- `test`: adding or updating tests, eg add integration tests using detox.
- `chore`: tooling changes, e.g. change CI config.

Our pre-commit hooks verify that your commit message matches this format when committing.

### Linting and tests

We use [TypeScript](https://www.typescriptlang.org/) for type checking, [Biome](https://biomejs.dev/) for linting and formatting, and [Jest](https://jestjs.io/) for testing.

Pull requests run lint, TypeScript and Jest in the Build workflow.

### Scripts

The `package.json` file contains various scripts for common tasks:

- `yarn bootstrap`: install locked dependencies and refresh the example's local library package.
- `yarn typescript`: type-check files with TypeScript.
- `yarn lint`: check source files with Biome.
- `yarn test`: run unit tests with Jest.
- `yarn example start`: start the Metro server for the example app.
- `yarn example android`: run the example app on Android.
- `yarn example ios`: run the example app on iOS.

### Sending a pull request

> **Working on your first pull request?** You can learn how from this _free_ series: [How to Contribute to an Open Source Project on GitHub](https://egghead.io/series/how-to-contribute-to-an-open-source-project-on-github).

When you're sending a pull request:

- Prefer small pull requests focused on one change.
- Verify that linters and tests are passing.
- Review the documentation to make sure it looks good.
- Follow the pull request template when opening a pull request.
- For pull requests that change the API or implementation, discuss with maintainers first by opening an issue.

## Updating React Native

Update React Native, React, their Babel preset and React types in the root and example together. The example owns the React Native Test App dependency. Match the example's Metro and TypeScript configs to React Native, its renderer to React, and its platform CLI packages to the [compatible Community CLI release](https://github.com/react-native-community/cli#compatibility). Regenerate both Yarn lockfiles and use the iOS development workflow above to verify the new version. If Dependabot proposes updates for one manifest, combine the related changes before merging. Bootstrap checks that the versions agree.

## Releasing

Use the Node version in `.tool-versions` and Yarn Classic 1.22.22. On macOS with Xcode and CocoaPods, run `yarn release:check` to verify the packed JavaScript, type declarations and native files, then compile the iOS example against the packed pod.

### Enable Trusted Publishing

In the npm settings for `react-native-color-picker-ios`, register a GitHub Actions trusted publisher with owner `Naturalclar`, repository `react-native-color-picker-ios` and workflow filename `release.yml`. Set the GitHub Actions repository variable `NPM_TRUSTED_PUBLISHING` to `true` after the npm registration is in place. GitHub Actions obtains short-lived npm credentials through OIDC. [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)

### Preview or publish a release

The Release workflow publishes after a successful push Build for the current `master` commit when conventional commits warrant a version bump. release-it publishes to npm and creates the git tag and GitHub Release.

To preview a release in GitHub Actions, run **Release** from `master` with **Publish this release to npm** unchecked. Choose **patch**, **minor** or **major** to preview an explicit bump. To publish an explicit bump, check the publish option once Trusted Publishing is enabled and the current `master` commit has a successful push Build.

After publication, set `release_version` to the published version and check all three destinations.

```sh
release_version="0.1.4"
npm view "react-native-color-picker-ios@$release_version" version &&
  git ls-remote --exit-code --tags origin "refs/tags/v$release_version" &&
  gh release view "v$release_version"
```

If a release run fails partway through, check the npm version and git tag before retrying. A version that already exists on npm cannot be published again.

## Code of Conduct

### Our Pledge

We as members, contributors, and leaders pledge to make participation in our community a harassment-free experience for everyone, regardless of age, body size, visible or invisible disability, ethnicity, sex characteristics, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and orientation.

We pledge to act and interact in ways that contribute to an open, welcoming, diverse, inclusive, and healthy community.

### Our Standards

Examples of behavior that contributes to a positive environment for our community include:

- Demonstrating empathy and kindness toward other people
- Being respectful of differing opinions, viewpoints, and experiences
- Giving and gracefully accepting constructive feedback
- Accepting responsibility and apologizing to those affected by our mistakes, and learning from the experience
- Focusing on what is best not just for us as individuals, but for the overall community

Examples of unacceptable behavior include:

- The use of sexualized language or imagery, and sexual attention or
  advances of any kind
- Trolling, insulting or derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information, such as a physical or email
  address, without their explicit permission
- Other conduct which could reasonably be considered inappropriate in a
  professional setting

### Enforcement Responsibilities

Community leaders are responsible for clarifying and enforcing our standards of acceptable behavior and will take appropriate and fair corrective action in response to any behavior that they deem inappropriate, threatening, offensive, or harmful.

Community leaders have the right and responsibility to remove, edit, or reject comments, commits, code, wiki edits, issues, and other contributions that are not aligned to this Code of Conduct, and will communicate reasons for moderation decisions when appropriate.

### Scope

This Code of Conduct applies within all community spaces, and also applies when an individual is officially representing the community in public spaces. Examples of representing our community include using an official e-mail address, posting via an official social media account, or acting as an appointed representative at an online or offline event.

### Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the community leaders responsible for enforcement at [INSERT CONTACT METHOD]. All complaints will be reviewed and investigated promptly and fairly.

All community leaders are obligated to respect the privacy and security of the reporter of any incident.

### Enforcement Guidelines

Community leaders will follow these Community Impact Guidelines in determining the consequences for any action they deem in violation of this Code of Conduct:

#### 1. Correction

**Community Impact**: Use of inappropriate language or other behavior deemed unprofessional or unwelcome in the community.

**Consequence**: A private, written warning from community leaders, providing clarity around the nature of the violation and an explanation of why the behavior was inappropriate. A public apology may be requested.

#### 2. Warning

**Community Impact**: A violation through a single incident or series of actions.

**Consequence**: A warning with consequences for continued behavior. No interaction with the people involved, including unsolicited interaction with those enforcing the Code of Conduct, for a specified period of time. This includes avoiding interactions in community spaces as well as external channels like social media. Violating these terms may lead to a temporary or permanent ban.

#### 3. Temporary Ban

**Community Impact**: A serious violation of community standards, including sustained inappropriate behavior.

**Consequence**: A temporary ban from any sort of interaction or public communication with the community for a specified period of time. No public or private interaction with the people involved, including unsolicited interaction with those enforcing the Code of Conduct, is allowed during this period. Violating these terms may lead to a permanent ban.

#### 4. Permanent Ban

**Community Impact**: Demonstrating a pattern of violation of community standards, including sustained inappropriate behavior, harassment of an individual, or aggression toward or disparagement of classes of individuals.

**Consequence**: A permanent ban from any sort of public interaction within the community.

### Attribution

This Code of Conduct is adapted from the [Contributor Covenant][homepage], version 2.0,
available at https://www.contributor-covenant.org/version/2/0/code_of_conduct.html.

Community Impact Guidelines were inspired by [Mozilla's code of conduct enforcement ladder](https://github.com/mozilla/diversity).

[homepage]: https://www.contributor-covenant.org

For answers to common questions about this code of conduct, see the FAQ at
https://www.contributor-covenant.org/faq. Translations are available at https://www.contributor-covenant.org/translations.
