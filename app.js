// Step 3: Global state to hold our habits
let globalHabits = [];
let currentFilter = 'all'; // can be 'all', 'active', 'completed'

// Step 7: Initialize the application
async function init() {
    await loadHabits();
    renderHabits(globalHabits);
}

// Step 3: Fetching Data
async function loadHabits() {
    const listContainer = document.getElementById('habit-list');
    listContainer.innerHTML = '<li class="message">Loading habits...</li>';

    try {
        // Fetch from the local/api endpoint (simulating the Raspberry Pi)
        const response = await fetch('/api/data.json');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        globalHabits = data;
    } catch (error) {
        console.error("Failed to load habits:", error);
        listContainer.innerHTML = '<li class="message" style="color: var(--danger-color)">Failed to load habits. Please ensure the server is running.</li>';
    }
}

// Step 4: Rendering the List
function renderHabits(habitsArray) {
    const listContainer = document.getElementById('habit-list');
    listContainer.innerHTML = ''; // Clear current list

    // Apply the current filter
    const filteredHabits = habitsArray.filter(habit => {
        if (currentFilter === 'active') return !habit.completed;
        if (currentFilter === 'completed') return habit.completed;
        return true; // 'all'
    });

    if (filteredHabits.length === 0) {
        listContainer.innerHTML = '<li class="message">No habits found.</li>';
        return;
    }

    filteredHabits.forEach(habit => {
        // Create the <li> element
        const li = document.createElement('li');
        li.className = `habit-item ${habit.completed ? 'completed' : ''}`;

        // Create the checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'habit-checkbox';
        checkbox.checked = habit.completed;
        checkbox.onclick = () => toggleHabit(habit.id); // Step 5 attachment

        // Create the text span
        const span = document.createElement('span');
        span.className = 'habit-name';
        span.textContent = habit.name;

        // Assemble the list item
        li.appendChild(checkbox);
        li.appendChild(span);

        // Add to the list container
        listContainer.appendChild(li);
    });
}

// Step 5: Toggling Habit Status
function toggleHabit(habitId) {
    // Find the habit by ID and flip its completed status
    const habit = globalHabits.find(h => h.id === habitId);
    if (habit) {
        habit.completed = !habit.completed;
        renderHabits(globalHabits); // Re-render the list to show changes
    }
}

// Step 6: Filtering Habits
function filterHabits(filterType) {
    currentFilter = filterType;

    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`btn-${filterType}`).classList.add('active');

    // Re-render with the new filter applied
    renderHabits(globalHabits);
}

// Start the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
