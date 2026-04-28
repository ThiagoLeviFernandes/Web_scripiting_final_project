# Habit Tracker (Pi-Backed Web App)

## Project Description

This project is a simple Habit Tracker web application that uses a Raspberry Pi to serve JSON data as a mini API. The front-end fetches this data and displays a list of habits. Users can toggle whether a habit is completed and filter habits based on their status.

The goal of this project is to demonstrate understanding of API interaction, DOM manipulation, and test-first design using plain JavaScript without external frameworks.

---

## Mini API Schema

The application uses a JSON file served from the Raspberry Pi at:

/api/data.json

Example structure:

[
{ "id": 1, "name": "Workout", "completed": false },
{ "id": 2, "name": "Read Bible", "completed": true }
]

### Fields:

* **id (number):** Unique identifier for each habit
* **name (string):** Name of the habit
* **completed (boolean):** Whether the habit is completed

---

## Component Model

The application is structured using simple JavaScript functions:

* **init()**

  * Starts the application
  * Loads data and renders UI

* **loadHabits()**

  * Fetches JSON data from the API
  * Stores it in a global variable

* **renderHabits(habitsArray)**

  * Displays habits in the UI
  * Applies filtering logic
  * Handles empty state

* **toggleHabit(habitId)**

  * Toggles the completed status of a habit
  * Re-renders the UI

* **filterHabits(filterType)**

  * Changes which habits are displayed (all, active, completed)
  * Updates UI state

* **runTests()**

  * Runs console.assert tests to verify correctness

---

## Test Plan

The following tests are implemented:

1. **Data is an array**

   * Ensures API returns correct structure

2. **Data is not empty**

   * Confirms data is loaded properly

3. **Required fields exist**

   * Each habit has id, name, and completed

4. **UI renders correct number of elements**

   * DOM matches data length

5. **Non-mutation test**

   * renderHabits() does not modify original data

6. **Edge case (empty array)**

   * Displays “No habits found” safely

---

## Test Results

All tests pass successfully when the application loads.

Example console output:

* “Running tests…”
* No assertion errors
* “Tests finished”

---

## LLM Collaboration

### Example Prompts Used

**Planning Prompt:**
“I’m building a small web app using a Raspberry Pi API. Help me break this into steps.”

**Testing Prompt:**
“Create console.assert tests for data, UI, non-mutation, and edge cases.”

---

### What I Accepted

* Using fetch() to load JSON data
* Structuring the app with functions (render, toggle, filter)
* Using console.assert for testing

### What I Changed

* Simplified logic to keep it beginner-friendly
* Avoided unnecessary complexity or frameworks
* Added loading and error states
* Focused on readability and explainability

---

## Reflection

### Where I understood more than the LLM

I simplified the solution and ensured the code was easy to explain instead of overcomplicated.

### Where the LLM helped

The LLM helped organize the steps of the project and suggested useful tests.

---

## How to Run

1. Start the Raspberry Pi server (see PI_SETUP.md)
2. Open the front-end in a browser
3. Ensure the API is accessible at /api/data.json
4. The app will load automatically
