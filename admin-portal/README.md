# AdminPortal

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.9.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

This project uses [Playwright](https://playwright.dev/) for end-to-end testing.

### Running Tests

```bash
# Run all tests (Chromium and Firefox)
npm run e2e

# Run tests in UI mode (interactive)
npm run e2e:ui

# Run tests in headed mode (see browser)
npm run e2e:headed

# Run tests for specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
```

### Viewing Test Reports

After running tests, view the HTML report with:

```bash
npm run e2e:report
```

### Test Features

The Playwright configuration includes:

- **Multi-browser testing**: Tests run on both Chromium and Firefox
- **Automatic screenshots**: Screenshots are captured on test failures
- **Video recording**: Videos are recorded for failed tests
- **Trace files**: Full test traces (including DOM snapshots, network requests, and console logs) are saved on failures
- **Parallel execution**: Tests run in parallel for faster execution

### Test Configuration

Test configuration is located in `playwright.config.ts`. The setup includes:

- **Base URL**: `http://localhost:4200`
- **Auto-start dev server**: The Angular dev server starts automatically when running tests
- **Test directory**: `./e2e`
- **Browsers**: Chromium and Firefox

For more information, visit the [Playwright documentation](https://playwright.dev/).

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
