// tests.js - Simple Verification Tests

function runTests() {
    console.log("Running Habit Tracker Tests...");

    // Test 1: Data is an array
    console.assert(Array.isArray(globalHabits), "Test 1 Failed: Data is not an array");

    // Test 2: Data is not empty
    console.assert(globalHabits.length > 0, "Test 2 Failed: Data array is empty");

    // Test 3: Each item has required fields
    globalHabits.forEach(habit => {
        console.assert(typeof habit.id === 'number', `Test 3 Failed: habit ${habit.id} missing valid id (number)`);
        console.assert(typeof habit.name === 'string', `Test 3 Failed: habit ${habit.id} missing valid name (string)`);
        console.assert(typeof habit.completed === 'boolean', `Test 3 Failed: habit ${habit.id} missing valid completed flag (boolean)`);
    });

    // Test 4: UI renders the correct number of elements
    // Ensure the filter is set to 'all' before checking
    filterHabits('all'); 
    const listItems = document.querySelectorAll('.habit-item');
    console.assert(listItems.length === globalHabits.length, "Test 4 Failed: Number of UI elements doesn't match data array length");

    // Test 5: Render function does NOT mutate original data
    const originalDataString = JSON.stringify(globalHabits);
    renderHabits(globalHabits); // Trigger a render
    console.assert(JSON.stringify(globalHabits) === originalDataString, "Test 5 Failed: renderHabits modified the original data array");

    // Test 6: Edge case: empty array shows a safe message
    const emptyArray = [];
    renderHabits(emptyArray); // Feed the render function an empty array
    const listContainer = document.getElementById('habit-list');
    console.assert(listContainer.innerHTML.includes('No habits found.'), "Test 6 Failed: Empty array did not display the safe message");

    // Cleanup: Re-render the original data so the app goes back to normal after tests
    renderHabits(globalHabits);
    
    console.log("Tests finished.");
}

// Wait for the app to finish its initial data fetch before running tests
setTimeout(runTests, 1000);
