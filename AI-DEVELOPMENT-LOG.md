
# EventReady — AI Collaboration & Development Log

## Developer

Smitty

## AI Coding Assistant

ChatGPT

## Project Overview

EventReady was developed through an incremental,
collaborative process using ChatGPT as an AI
coding assistant and Visual Studio Code as the
development environment.

Each major feature was implemented, reviewed,
and tested before moving to the next stage.

## Phase 1 — Planning and Design

- Established the website's purpose.
- Identified the target audience.
- Selected Open-Meteo APIs.
- Organized the website sections.
- Established the visual design direction.

## Phase 2 — HTML Development

- Created the main website structure.
- Developed the navigation and hero section.
- Created the event planning form.
- Established containers for API results.
- Added equipment and checklist sections.
- Created the contact form.

## Phase 3 — CSS Development

- Established a consistent color palette.
- Styled navigation, buttons, forms, and cards.
- Improved spacing and typography.
- Created responsive layouts.
- Reviewed the website visually in the browser.

## Phase 4 — JavaScript Development

- Implemented event listeners.
- Created equipment calculation functions.
- Developed tent size recommendations.
- Added dynamic equipment result cards.
- Implemented form validation.
- Developed interactive checklist functionality.

## Phase 5 — API Integration

- Integrated the Open-Meteo Geocoding API.
- Integrated the Open-Meteo Weather Forecast API.
- Used asynchronous JavaScript functions.
- Used fetch(), async, await, and try/catch.
- Processed JSON response data.
- Displayed weather information dynamically.
- Created weather-based preparation advice.

## Phase 6 — Debugging and Problem Solving

### Issue 1 — Equipment Results Not Displaying

Problem:
Equipment recommendations were not displaying
as expected after form submission.

Resolution:
Reviewed the result container, JavaScript
rendering logic, and element visibility.

Outcome:
Equipment recommendations displayed correctly.

### Issue 2 — JavaScript Async Syntax Error

Problem:
The browser reported an error involving the
await keyword outside an async function.

Resolution:
Reviewed the geocoding function and identified
duplicate code outside the function body.

The duplicate code was removed.

Outcome:
JavaScript execution and API requests resumed
successfully.

### Issue 3 — Ambiguous Location Results

Problem:
The geocoding API returned multiple possible
locations for a user's search.

Resolution:
Refined the location selection logic to improve
the handling of city and state searches.

Outcome:
The application successfully retrieved weather
information for Greenville, North Carolina.

### Issue 4 — Forecast Availability

Problem:
Weather forecasts are not available indefinitely
into the future.

Resolution:
Implemented handling for event dates outside
the available forecast period.

Outcome:
Users receive a helpful message instead of
an empty or misleading weather forecast.

## Phase 7 — Additional Functionality

- Added checklist progress tracking.
- Implemented LocalStorage.
- Added checklist save and reset functionality.
- Implemented contact form submission handling.
- Added confirmation messages.
- Included external event safety resources.

## Phase 8 — Quality Assurance

The following features were tested manually
in the browser:

| Test | Result |
|---|---|
| Event planning form | Passed |
| Equipment calculations | Passed |
| Additional equipment options | Passed |
| Weather API requests | Passed |
| Geocoding | Passed |
| Weather preparation advice | Passed |
| Invalid location handling | Passed |
| Unavailable forecast handling | Passed |
| Invalid guest count | Passed |
| Required form fields | Passed |
| Checklist progress tracking | Passed |
| Checklist save and reset | Passed |
| Contact form submission | Passed |
| Email validation | Passed |
| Desktop layout | Passed |
| Mobile layout | Passed |

## Examples of AI Follow-Up Requests

The following examples summarize the types of
follow-up requests used during development.
They are not verbatim conversation transcripts.

- Help identify why equipment results are hidden.
- Help resolve the JavaScript async syntax error.
- Improve the handling of ambiguous locations.
- Display weather information in organized cards.
- Generate advice based on weather conditions.
- Add checklist progress tracking.
- Save checklist progress using LocalStorage.
- Test invalid form inputs.
- Review the responsive mobile layout.
- Create project documentation.

## Skills Practiced

- Semantic HTML
- CSS styling
- Responsive web design
- JavaScript variables and functions
- Arrays and objects
- Conditional statements
- Event listeners
- DOM manipulation
- Asynchronous JavaScript
- API integration
- JSON data processing
- Error handling
- LocalStorage
- Browser Developer Tools
- Debugging and troubleshooting
- Technical documentation

## Developer Responsibility

ChatGPT provided guidance, code suggestions,
explanations, and troubleshooting assistance.

The developer implemented the code in Visual
Studio Code, reviewed browser output, tested
functionality, identified problems, and worked
with the AI assistant to resolve issues.

## Final Reflection

EventReady demonstrates how HTML, CSS,
JavaScript, and public APIs can work together
to solve a practical real-world problem.

The development process reinforced the
importance of incremental testing, debugging,
responsive design, and responsible AI-assisted
software development.
