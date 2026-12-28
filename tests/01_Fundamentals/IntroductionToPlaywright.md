What is Playwright?
Playwright is an open-source browser automation tool developed by Microsoft, primarily used for automating and testing web applications.
It allows us to perform browser activities programmatically, just as a real user would perform them manually.
For example:
    • Launching a browser.
    • Navigating to a website.
    • Entering values in textboxes.
    • Clicking buttons.
    • Selecting dropdown options.
    • Handling multiple browser tabs.
    • Uploading and downloading files.
    • Validating application functionality.
Playwright Test additionally provides a test runner, assertions, parallel execution, test isolation and debugging capabilities.
From Claude answer :===>

what is meant by playwright  ?
Playwright is an open-source automation framework developed by Microsoft, mainly used for end-to-end testing of web applications. It supports Chromium, Firefox and WebKit with a single API, and works with JavaScript, TypeScript, Python, Java and .NET. Its key strengths are auto-waiting, which reduces flaky tests, browser contexts for isolated sessions, and built-in debugging tools like Trace Viewer and Codegen. It also supports API testing and network mocking."
Terms the interviewer may ask about
    • Auto-waiting: Playwright waits for an element to be ready (for example, visible and enabled) before acting on it. 
    • Browser context: This is like a fresh incognito window, so one test's cookies and login don't affect another. 
    • Trace Viewer: It lets you replay a test step by step to find why it failed. 
    • Codegen: It records your actions in the browser and generates code from them. 
    • WebKit: This is the engine behind Safari.


The underlying browser automation capabilities are broadly shared across these languages, but their testing frameworks differ. Playwright
For example:
Language	Test framework
JavaScript / TypeScript	Playwright Test
Java	JUnit / TestNG
C#	NUnit / MSTest / xUnit
Python	pytest
	



What is the difference between Playwright Library and Playwright Test?

Playwright Library
The Playwright Library provides APIs for automating browsers.
Playwright Library only controls the browser. It can open pages, click and type, but you arrange everything else yourself.
Here, we are manually managing:
    • Browser creation.
    • Browser context creation.
    • Page creation.
    • Browser closure.
Playwright Test
Playwright Test provides browser automation capabilities along with an integrated testing framework.
Playwright Test is the Library plus a complete testing framework. It runs your tests, checks results and creates reports.
Think of the Library as a car engine and Playwright Test as the whole car. 
Here, Playwright Test manages the required browser, context and page through its fixtures.
Feature	Playwright Library	Playwright Test
npm package	playwright	@playwright/test
Browser automation	Yes	Yes
Integrated test runner	No	Yes
Built-in testing assertions	No	Yes
Hooks and fixtures	Not provided as test-runner features	Yes
Automatic test reporting	No	Yes
Managed parallel test execution	No	Yes

For end-to-end testing projects, Playwright recommends using @playwright/test. Playwright
In simple words: Playwright Library helps us automate browsers, whereas Playwright Test helps us build and execute a complete automation testing suite.
Point	Playwright Library	Playwright Test
Package	playwright	@playwright/test
Main use	Automation, scraping, screenshots, PDFs	End-to-end testing
Browser setup and closing	You write it	Handled automatically
Test runner	Not included	Built in
Assertions	Bring your own	Built-in expect with auto-retry
Parallel runs and retries	You build it	Built in
Reports	You build it	HTML and other reporters
Configuration	In your code	playwright.config.ts
Run command	node script.js	npx playwright test
	
Interview-ready answer
"Playwright Library is the core browser automation API, where I manage the browser, context and page myself. Playwright Test is the test framework built on top of it, with a test runner, fixtures, auto-retrying assertions, parallel execution, retries and reporting. For testing I'd use Playwright Test, and for tasks like scraping or generating PDFs, the Library is enough."
Features and Advantages of Playwright
This question was asked in all four previous reviews.
2.1 Cross-browser testing
Playwright supports three major browser engines:
Browser engine	Related browsers
Chromium	Google Chrome, Microsoft Edge
Firefox	Mozilla Firefox
WebKit	Safari
Playwright can also execute tests using branded browsers such as Google Chrome and Microsoft Edge. Playwright
Example
Suppose the checkout functionality works correctly in Chrome, but the payment button is not displayed properly in Firefox.
Using Playwright, we can execute the same test across multiple browser projects without rewriting the test.
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
These commands require the corresponding projects to be configured.

2.2 Cross-platform support
Playwright supports multiple operating systems:
    • Windows
    • Linux
    • macOS
For example, you can develop your automation framework on your Windows laptop and execute it on a Linux-based Jenkins server.

2.3 Auto-waiting mechanism
Auto-waiting is one of the most important features of Playwright.
Scenario
Suppose a Login button appears after three seconds because the application is loading.
In Selenium, we commonly handle this using an explicit wait.
Selenium Java
WebDriverWait wait = new WebDriverWait(
    driver, Duration.ofSeconds(10)
);

wait.until(
    ExpectedConditions.elementToBeClickable(By.id("login"))
).click();
Playwright JavaScript
await page.locator('#login').click();
Before performing the click, Playwright checks the relevant conditions automatically.
These checks include:
    • Whether the locator identifies a single element.
    • Whether the element is visible.
    • Whether the element is stable.
    • Whether the element is enabled.
    • Whether the element can receive the click.
If the required conditions are not satisfied within the applicable timeout, the action fails. Playwright
Advantage
    • Reduces unnecessary explicit waits.
    • Reduces synchronization-related failures.
    • Makes automation code easier to maintain.
Important review point: Auto-waiting does not mean we never need additional waits or assertions. We must still validate application-specific outcomes.
We will cover auto-waiting and all element actionability checks separately in detail.

2.4 Browser context isolation
A browser context is an independent browser session, similar to an incognito browsing profile.
Consider two customers using your e-commerce application:
    • Customer A adds eyeglasses to their cart.
    • Customer B adds contact lenses to their cart.
We can create two separate browser contexts within the same browser.
const contextA = await browser.newContext();

const contextB = await browser.newContext();
Each context maintains its own browser storage, authentication state and cookies.
Browser
   │
   ├── Browser Context A
   │       └── Customer A Page
   │
   └── Browser Context B
           └── Customer B Page
By default, Playwright Test provides a fresh browser context for each test, helping prevent tests from interfering with each other's browser sessions. Playwright
Advantages
    • Independent test execution.
    • Supports multiple user scenarios.
    • Prevents unwanted sharing of login sessions.
    • Supports reliable parallel execution.
Browser isolation does not automatically isolate shared backend data, such as database records.

2.5 Built-in assertions
Playwright Test provides its own assertion functionality.
For example:
await expect(page).toHaveTitle('Shopping Website');
await expect(page.locator('#login')).toBeVisible();
await expect(page.locator('#cart-count')).toHaveText('1');
Auto-retrying assertions
Consider:
await expect(page.locator('#success-message')).toBeVisible();
If the success message is not immediately visible, Playwright can retry the assertion until it becomes visible or the assertion timeout expires.
Advantage
We do not need to separately implement polling logic for supported auto-retrying assertions.

2.6 Parallel test execution
Playwright Test can execute tests using multiple worker processes.
Suppose we have 20 independent test cases, with each taking one minute.
Sequential execution
Worker 1 → Test 1 → Test 2 → ... → Test 20
Approximate execution time: 20 minutes.
Parallel execution using four workers
Worker 1 → 5 tests
Worker 2 → 5 tests
Worker 3 → 5 tests
Worker 4 → 5 tests
Ideal execution time: 5 minutes, excluding overhead and assuming an even distribution.
npx playwright test --workers=4
By default, test files can execute in parallel, while tests within an individual file execute sequentially unless parallel execution is explicitly configured. Playwright
This will be particularly useful when we integrate the framework with Jenkins.

2.7 Headed and headless execution
Headed mode
The browser interface is visible while executing automation scripts.
npx playwright test --headed
Useful for:
    • Learning automation.
    • Observing browser actions.
    • Investigating failures.
    • Demonstrating the framework.
Headless mode
The browser executes without displaying its normal graphical interface.
npx playwright test
Playwright Test runs headlessly by default, unless configured otherwise.
Useful for:
    • CI/CD pipelines.
    • Automated regression runs.
    • Execution on servers without a graphical desktop.

2.8 Automatic code generation – Codegen
Playwright provides a recording tool known as Codegen.
It allows us to record browser actions and generate automation scripts.
For example:
npx playwright codegen https://example.com
We can perform browser activities, and Codegen generates corresponding Playwright code.
Advantage
    • Helps generate initial automation scripts quickly.
    • Helps identify suitable locators.
    • Supports recording assertions.
    • Useful for beginners and exploratory automation.
However, generated scripts should be reviewed and improved before adding them to a maintainable automation framework.

2.9 Debugging and troubleshooting
Playwright provides several debugging tools.
Tool	Purpose
Playwright Inspector	Debug tests interactively
UI Mode	Explore, run and investigate tests
Trace Viewer	Analyze recorded test execution
Screenshots	Capture application state
Video recording	Review browser activities
HTML reports	Analyze passed, failed and skipped tests
Suppose your checkout automation failed during a Jenkins regression run.
Instead of reproducing every step manually, you can investigate recorded actions, snapshots, screenshots and relevant network information using the captured artifacts.

2.10 Mobile browser emulation
Playwright supports emulating mobile browser settings.
For example:
const context = await browser.newContext({
    viewport: {
        width: 390,
        height: 844
    },
    isMobile: true,
    hasTouch: true
});
We can emulate characteristics such as:
    • Mobile screen size.
    • Touch support.
    • User agent.
    • Device scale factor.
Important: Mobile browser emulation is not the same as automating native Android or iOS applications using Appium.

2.11 API testing
Playwright is not limited to UI automation. It also supports sending HTTP requests for API testing. Playwright
For example:
const response = await request.get('/api/products');

expect(response.status()).toBe(200);
This is an illustrative snippet assuming a configured API base URL.
Considering your existing API testing experience, this functionality can be useful for:
    • Creating test data.
    • Validating backend responses.
    • Verifying order details.
    • Preparing application states before UI testing.
API automation is supplementary to your provided syllabus, so we will not let it delay our review preparation.


Playwright Architecture
This is a very important review question and was asked in all four previous reviews.
3.1 What is architecture?
Architecture explains how the different components of an application or tool communicate and work together.
In Playwright, we need to understand how our JavaScript test script communicates with the browser and performs the requested actions.
3.2 Playwright architecture diagram
           QA Automation Engineer
                     │
                     ▼
           JavaScript Test Script
                     │
                     ▼
            Playwright Test Runner
          (Workers, Hooks, Fixtures)
                     │
                     ▼
               Playwright API
         (page.goto, click, fill, etc.)
                     │
                     ▼
          Playwright Automation Core
                     │
                     ▼
      Browser-Specific Automation Protocols
                     │
      ┌──────────────┼──────────────┐
      ▼              ▼              ▼
   Chromium        Firefox        WebKit
      │              │              │
      └──────────────┼──────────────┘
                     ▼
               Web Application
This is a simplified conceptual representation of Playwright's architecture.
Let us understand every component individually.
Component 1: JavaScript test script
This is the automation code written by the QA engineer.
await page.locator('#login').click();
This instruction requests Playwright to click the Login element.

Component 2: Playwright Test Runner
The test runner is responsible for managing the execution of automation tests.
Its responsibilities include:
    • Discovering test files.
    • Scheduling test execution.
    • Managing worker processes.
    • Managing fixtures.
    • Executing hooks.
    • Handling retries.
    • Processing test results.
    • Generating reports.
It is similar in purpose to TestNG in Java or NUnit in C#, although Playwright Test also provides browser-specific integrations.

Component 3: Playwright API
The Playwright API provides methods that allow our automation code to interact with the browser.
Examples:
page.goto()
locator.click()
locator.fill()
browser.newContext()
These methods allow us to communicate with Playwright without implementing low-level browser communication ourselves.

Component 4: Playwright automation core
This is the underlying implementation that processes browser automation commands.
Its responsibilities include:
    • Managing browser instances.
    • Managing browser contexts and pages.
    • Communicating with browsers.
    • Processing browser events.
    • Coordinating element interactions.
This layer hides the differences between different browser engines from the automation engineer.

Component 5: Browser communication
Playwright uses browser-specific automation protocols to communicate with supported browsers.
For Chromium-based browsers, it can use the Chrome DevTools Protocol (CDP).
Firefox and WebKit use their respective browser automation mechanisms.
What is a protocol?
A protocol defines the rules and format used by two components to communicate.
In simple words:
Playwright sends a command
            ↓
Browser processes the command
            ↓
Browser sends a response
Browser events can also be communicated back to Playwright.
Playwright supports connecting to remote browser servers using its own protocol over WebSocket and connecting to existing Chromium-based browsers through CDP. However, not every local Playwright connection is a WebSocket connection. Playwright
Important review point: Do not say that Playwright uses CDP for all three browser engines.

3.3 How does a Playwright click operation work internally?
Consider the following instruction:
await page.locator('#login').click();
Conceptually, the following process occurs:
    1. The JavaScript test calls the Playwright API.
    2. Playwright resolves the locator to the corresponding element.
    3. Playwright performs the applicable actionability checks.
    4. Once the element is ready, Playwright communicates the necessary instructions to the browser.
    5. The browser performs the click.
    6. Playwright receives the operation result.
    7. The promise resolves, allowing the next awaited instruction to execute.
If the operation fails, JavaScript receives a rejected promise, and Playwright Test normally marks the test as failed unless the failure is handled.
This is where your JavaScript Promises and async/await knowledge becomes useful.
 Playwright follows a client-server architecture. The test script is 
the client and it is having divided into the three layer 
1.Client layer 
2. Playwright server layer
3. Browser Engine Layer 
Client Layer (Your Test Code):
--------------------------------
This is where users write test scripts in supported programming 
languages such asJavaScript/TypeScript, Python, Java, or C#/.NET.
The client is responsible for sending commands to the server.

Playwright Server (Core Layer):
----------------------------------
A Node.js process that acts as an intermediary.
It receives commands from the client, translates them into
browser-specific instructions.
 
 Browser Layer (Browser Engines):
-----------------------------------
This layer consists of web browsers (Chromium, Firefox, and WebKit) 
that execute the automation actions.
These run in separate, isolated processes, ensuring stability and
the ability to run multiple tests in parallel within different 
"browser contexts" (incognito-like sessions)

Communication & Flow:
----------------------

Connection Establishment:
When a test run starts, the client and the Playwright server 
establish a single, persistent WebSocket connection. This is a
bidirectional channel that stays open until all tests are complete.

Command Translation:
The test code in the client is converted into a structured 
JSON format.

Command Execution:
The JSON instructions are sent from the client to the server 
over the WebSocket connection.

Browser Communication:
The Playwright server then communicates with the specific browser 
engine using native browser protocols,such as the Chrome DevTools 
Protocol (CDP) for Chromium, or Playwright's custom protocols.
Native protocols operate at the browser engine level, not the UI
level.

Feedback Loop:
The browser executes the action (e.g., navigating to a URL, clicking
 a button) and sends a message back to the Playwright server 
(e.g., page loaded, element clicked), which then informs the client.

This architecture, particularly the use of a single persistent 
WebSocket connection,eliminates the overhead of repeatedly 
establishing and terminating HTTP connections for each command
(as seen in older Selenium implementations), resulting in faster 
and more reliable test execution.

From claude:==>

Playwright follows a client-server architecture. The test script is the client, and it sends commands to the Playwright server. The server talks to Chromium, Firefox or WebKit over a persistent connection, using a pipe or WebSocket. This allows two-way communication, which makes execution fast and supports auto-waiting and network interception. Inside a browser, we can create multiple isolated contexts, each with its own pages.

4. Playwright vs Selenium vs Cypress
Since you already have experience with Selenium and Cypress, this topic should be relatively easy for you.
Feature	Playwright	Selenium	Cypress
Developed by	Microsoft	Open-source Selenium project/ThoughtWorks(2004)	Cypress
Supported languages	JS, TS, Java, Python, C#	Java, C#, Python, JS and others	JS and TS
Architecture	External browser automation through browser-specific protocols	W3C WebDriver architecture, with BiDi support	Commands primarily execute inside the browser
Browser driver management	Managed through Playwright tooling	Browser drivers; Selenium Manager can automate management	Managed through Cypress
Test runner	Built-in Playwright Test for JS/TS	External frameworks such as TestNG and NUnit	Built-in
Auto-waiting	Built-in actionability checks	Commonly handled using explicit and implicit waits	Built-in retry mechanisms
Assertions	Built-in	Usually provided by testing frameworks	Built-in
Parallel execution	Built-in workers	Test runner or Grid	Supported, including Cypress Cloud workflows
Multiple tabs/windows	Supported	Supported	Requires additional approaches for some scenarios
Multiple isolated contexts	Supported	Usually separate driver sessions	Different test isolation model
API testing	Built-in request APIs	Additional libraries generally used	Built-in request APIs
Network mocking	Built-in	Possible using supported APIs and integrations	Built-in
Code generation	Codegen	Selenium IDE	Cypress Studio
Debugging	Inspector, UI Mode, Trace Viewer	IDE and supporting tools	Cypress interactive runner
	

from claude :===>

Point	Selenium	Playwright	Cypress
Made by	Selenium open-source project	Microsoft	Cypress.io
Languages	Java, Python, C#, Ruby, JavaScript	JavaScript, TypeScript, Python, Java, C#	JavaScript, TypeScript
Browsers	Chrome, Edge, Firefox, Safari	Chromium, Firefox, WebKit	Chrome family, Firefox, WebKit (experimental)
How it works	WebDriver, plus BiDi	Persistent connection to browser	Test code runs inside the browser
Waiting	Mostly you add waits	Auto-wait	Auto-retry
Multiple tabs	Yes, by switching windows	Yes, built in	Not directly, needs a plugin
iframes	Switch into the frame	Easy with frame locators	Possible but limited
Parallel runs	TestNG or Grid, for example	Built into Playwright Test	CI setup or Cypress Cloud
Native mobile apps	No (use Appium)	No	No
	

Q1. What is Playwright?
Interview-ready answer:
Playwright is an open-source browser automation tool developed by Microsoft for automating modern web applications. It supports multiple programming languages, including JavaScript, TypeScript, Java, Python and C#.
It supports Chromium, Firefox and WebKit browsers. It provides features such as auto-waiting, browser context isolation, cross-browser testing, API testing and network interception.
When using JavaScript with Playwright Test, we also get an integrated test runner, assertions, parallel execution, fixtures and reporting capabilities.

Q2. What are the features and advantages of Playwright?
Interview-ready answer:
Playwright provides several features that help improve the reliability and maintainability of automation tests.
It supports cross-browser and cross-platform testing. Its auto-waiting mechanism checks whether elements are ready before performing actions, reducing unnecessary synchronization logic.
It provides browser contexts for independent test sessions. Playwright Test supports parallel execution, built-in assertions, fixtures, hooks and reporting.
It also provides useful development and debugging tools such as Codegen, Playwright Inspector, UI Mode and Trace Viewer.

Q3. Explain the architecture of Playwright.
Interview-ready answer:
When using JavaScript with Playwright Test, we write our automation scripts using Playwright APIs.
The Playwright Test Runner manages test execution, workers, fixtures, hooks and reporting.
When a Playwright method is called, the underlying automation core processes the command and communicates with the browser using browser-specific automation protocols.
The browser performs the requested operation and communicates the result back to Playwright.
Unlike traditional Selenium WebDriver automation, Playwright does not require us to manage separate ChromeDriver or GeckoDriver executables for its standard browser automation workflow.

Q4. What is the difference between Playwright and Selenium?
Interview-ready answer:
Both Playwright and Selenium are browser automation tools.
Selenium primarily uses the W3C WebDriver standard to communicate with browsers, whereas Playwright uses browser-specific automation mechanisms.
Playwright provides built-in auto-waiting, browser context isolation and network interception. Playwright Test also provides an integrated test runner, assertions, parallel execution and reporting.
In Selenium, we generally integrate external frameworks such as TestNG or NUnit for test execution and assertions, and frequently use explicit waits to handle synchronization.
Both tools are useful, and the choice depends on the project requirements, existing framework and team expertise.

Q5. What is the difference between Chromium and Chrome?
Interview-ready answer:
Chromium is an open-source browser project that provides the foundation for several browsers, including Google Chrome and Microsoft Edge.
Google Chrome is a browser developed by Google using Chromium, with additional Google-specific features and integrations.
Playwright commonly uses its managed Chromium browser build, but it also supports launching the branded Google Chrome browser using the Chrome channel.

7. Additional Follow-up Questions
These are also worth preparing for potential follow-ups during your review.
Question	Expected answer
Does Playwright require ChromeDriver?	No, not for its standard browser automation workflow.
Is Playwright only used for UI testing?	No, it also supports API testing.
Is Playwright Test the same as Playwright Library?	No. Playwright Test adds a managed testing framework.
Does Playwright support native mobile application testing like Appium?	Its primary mobile capabilities focus on browser automation and emulation.
Does Playwright use CDP for every browser?	No. Browser communication depends on the browser engine.
Can Playwright execute tests in headless mode?	Yes.
Can Playwright open multiple isolated browser sessions?	Yes, through browser contexts.
Is Playwright always faster than Selenium?	No. Execution speed depends on implementation and environment.

Technology	Purpose
JavaScript	Writing automation scripts
Node.js	Executing JavaScript outside the browser
npm	Installing and managing packages
npx	Executing package-provided commands
VS Code	Writing and debugging automation code
Playwright	Browser automation
Playwright Test	Managing and executing test cases
Git	Version control
GitHub	Hosting our automation repository
	

3.2 Why do we need Node.js for Playwright?
Our Playwright automation scripts will be written in JavaScript.
Node.js provides the runtime environment required to execute those scripts and run Playwright Test.
Node.js also supports the asynchronous programming functionality we use in Playwright, such as Promises and async/await.






4.1 What is npm?
npm is a package manager for the JavaScript and Node.js ecosystem.
It helps us install, update, remove and manage packages required by our project.
What is a package?
A package is a reusable collection of code that provides particular functionality.
npm install -D @playwright/test
This command installs Playwright Test as a development dependency in our project.
Understanding the command
Part	Meaning
npm	Package manager
install	Command to install a package
-D	Save as a development dependency
@playwright/test	Package name
	

4.2 Common npm commands
Command	Purpose
npm init	Initialize a Node.js project
npm init -y	Initialize a project with default settings
npm install	Install project dependencies
npm install package-name	Install a particular package
npm install -D package-name	Install a development dependency
npm uninstall package-name	Remove a package
npm update	Update packages within applicable version constraints
npm list	Display installed dependencies
npm run script-name	Execute a script defined in package.json
npm ci	Perform a clean installation using the lock file


4.3 What is npx? 

npx is commonly expanded as/stands for Node Package Execute. You may also see "Node Package Runner

npx is a command-line utility that allows us to execute commands provided by npm packages.
It is distributed with modern versions of npm.

npx is a tool that runs a package's command without you installing it globally. It comes along with npm, which is installed with Node.js. It's commonly read as "Node Package Execute".
In short, npm installs packages and npx runs them.
How it works
When you type npx playwright test:
    1. It first looks for Playwright inside your project (the node_modules folder). 
    2. If it isn't there, it can download it temporarily from the npm registry, usually asking you first. 
    3. Then it runs the command. 
Why it's useful
    • You don't need global installations. 
    • Each project can use its own version of a tool. 
    • You can try a tool without adding it to your project.
4.4 Practical example of npm vs npx
Suppose we are creating a new Playwright project.
Step 1: Install Playwright Test
npm install -D @playwright/test
Here, npm installs the required package.
Step 2: Install Playwright browsers
npx playwright install
Here, npx executes Playwright's browser installation command.
Step 3: Execute tests
npx playwright test
Here, npx executes Playwright's test runner command.
Step 4: Open the test report
npx playwright show-report
Here, npx executes Playwright's report command.
Simple way to remember
npm → Install and manage packages

npx → Execute package-provided commands
This is a useful general distinction, although npm can also execute scripts using npm run.


Difference between npm and npx
Feature	npm	npx
Primary purpose	Package management	Package command execution
Install project dependencies	Yes	Not its primary purpose
Execute package binaries	Through npm scripts or npm exec	Yes
Requires global package installation	No	No
Updates project dependencies when installing	Generally yes	Not normally
Playwright example	npm install -D @playwright/test	npx playwright test
4.6 Can we execute Playwright tests using npm instead of npx?
Yes.
Suppose our package.json contains:
{
    "scripts": {
        "test": "playwright test",
        "test:headed": "playwright test --headed",
        "report": "playwright show-report"
    }
}
We can execute:
npm test
Or:
npm run test:headed
Or:
npm run report
When npm executes these scripts, it makes locally installed package executables available.
Therefore, we do not necessarily need to write npx inside npm scripts.
Difference :===>
Point	npm	npx
Full form	Node Package Manager	Node Package Execute
Main job	Install, update and remove packages	Run package commands
Saves packages in your project	Yes, in node_modules and package.json	Not when it only downloads temporarily
Example	npm install @playwright/test	npx playwright test
Needs global install to run a tool	Often yes, if you want to run it from anywhere	No
	

What is the difference between npm and npx?
npm is a package manager used to install, update, remove and manage dependencies in a Node.js project.
npx is a command-line utility used to execute commands provided by npm packages without requiring them to be installed globally.
For example, in Playwright, we use:
npm install -D @playwright/test
to install Playwright Test as a development dependency.
Then we use:
npx playwright test
to execute our automation tests.
If Playwright is already installed locally, npx can use the locally installed executable instead of downloading the package again.
