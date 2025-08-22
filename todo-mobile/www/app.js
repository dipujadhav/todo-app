// DOM Elements
const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryButtons = document.querySelectorAll('.category-btn');
const tasksCounter = document.getElementById('tasks-counter');
const clearCompletedBtn = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');
const prioritySelect = document.getElementById('priority-select');
const categorySelect = document.getElementById('category-select');
const dueDateInput = document.getElementById('due-date');
const enableNotificationsBtn = document.getElementById('enable-notifications');

// App State
let tasks = [];
let currentFilter = 'all';
let currentCategory = 'all';
let darkMode = false;
let notificationsEnabled = false;

// Set default due date to today
dueDateInput.valueAsDate = new Date();

// Load tasks and settings from local storage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
    
    // Load theme preference
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) {
        darkMode = JSON.parse(savedTheme);
        if (darkMode) {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
}

// Save tasks to local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Save theme preference
function saveThemePreference() {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
}

// Toggle dark mode
function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    
    // Change icon based on mode
    if (darkMode) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    saveThemePreference();
}

// Generate unique ID for tasks
function generateId() {
    return Date.now().toString();
}

// Add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const priority = prioritySelect.value;
    const category = categorySelect.value;
    const dueDate = dueDateInput.value ? new Date(dueDateInput.value) : null;
    
    const newTask = {
        id: generateId(),
        text: taskText,
        completed: false,
        priority: priority,
        category: category,
        dueDate: dueDate,
        createdAt: new Date()
    };

    tasks.unshift(newTask); // Add to beginning of array
    taskInput.value = '';
    saveTasks();
    renderTasks();
    
    // Schedule notification if enabled and due date is set
    if (notificationsEnabled && dueDate) {
        scheduleNotification(newTask);
    }
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Toggle task completion status
function toggleTaskStatus(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

// Edit a task
function editTask(id, newText) {
    if (newText.trim() === '') return;
    
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, text: newText.trim() };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

// Filter tasks based on current filter and category
function getFilteredTasks() {
    let filteredTasks = tasks;
    
    // Apply status filter
    switch (currentFilter) {
        case 'active':
            filteredTasks = filteredTasks.filter(task => !task.completed);
            break;
        case 'completed':
            filteredTasks = filteredTasks.filter(task => task.completed);
            break;
    }
    
    // Apply category filter
    if (currentCategory !== 'all') {
        filteredTasks = filteredTasks.filter(task => task.category === currentCategory);
    }
    
    // Sort by due date (tasks with due dates first, then by date)
    filteredTasks.sort((a, b) => {
        // If both have due dates, sort by date
        if (a.dueDate && b.dueDate) {
            return new Date(a.dueDate) - new Date(b.dueDate);
        }
        // If only a has due date, it comes first
        if (a.dueDate && !b.dueDate) return -1;
        // If only b has due date, it comes first
        if (!a.dueDate && b.dueDate) return 1;
        // If neither has due date, maintain original order
        return 0;
    });
    
    return filteredTasks;
}

// Clear completed tasks
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

// Update tasks counter
function updateTasksCounter() {
    const activeTasks = tasks.filter(task => !task.completed).length;
    tasksCounter.textContent = `${activeTasks} task${activeTasks !== 1 ? 's' : ''} left`;
}

// Create task element
function createTaskElement(task) {
    const taskItem = document.createElement('li');
    taskItem.classList.add('task-item');
    taskItem.classList.add(`priority-${task.priority || 'medium'}`);
    
    if (task.completed) {
        taskItem.classList.add('completed');
    }
    
    // Add animation class for new tasks
    if (task.id === tasks[0]?.id) {
        taskItem.classList.add('new-task');
        setTimeout(() => {
            taskItem.classList.remove('new-task');
        }, 500);
    }

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTaskStatus(task.id));

    // Create task content container
    const taskContent = document.createElement('div');
    taskContent.classList.add('task-content');
    
    // Create task text
    const taskText = document.createElement('span');
    taskText.classList.add('task-text');
    taskText.textContent = task.text;
    
    // Create task metadata
    const taskMeta = document.createElement('div');
    taskMeta.classList.add('task-meta');
    
    // Add category badge if present
    if (task.category) {
        const categoryBadge = document.createElement('span');
        categoryBadge.classList.add('category-badge');
        categoryBadge.textContent = task.category;
        taskMeta.appendChild(categoryBadge);
    }
    
    // Add due date if present
    if (task.dueDate) {
        const dueDate = new Date(task.dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const dueDateEl = document.createElement('span');
        dueDateEl.classList.add('due-date-badge');
        
        // Format date as MM/DD/YYYY
        const formattedDate = `${dueDate.getMonth() + 1}/${dueDate.getDate()}/${dueDate.getFullYear()}`;
        dueDateEl.textContent = formattedDate;
        
        // Add class based on due date status
        if (dueDate < today) {
            dueDateEl.classList.add('overdue');
        } else if (dueDate.getTime() === today.getTime()) {
            dueDateEl.classList.add('due-today');
        }
        
        taskMeta.appendChild(dueDateEl);
    }
    
    // Add task metadata to content
    taskContent.appendChild(taskText);
    taskContent.appendChild(taskMeta);

    // Create task actions container
    const taskActions = document.createElement('div');
    taskActions.classList.add('task-actions');

    // Create edit button
    const editBtn = document.createElement('button');
    editBtn.classList.add('edit-btn');
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.addEventListener('click', () => {
        const newText = prompt('Edit task:', task.text);
        if (newText !== null) {
            editTask(task.id, newText);
        }
    });

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    // Append elements
    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);
    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskContent);
    taskItem.appendChild(taskActions);

    return taskItem;
}

// Render tasks based on current filter
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    taskList.innerHTML = '';

    filteredTasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });

    updateTasksCounter();
}

// Set active filter
function setFilter(filter) {
    currentFilter = filter;
    
    // Update active filter button
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderTasks();
}

// Set active category
function setCategory(category) {
    currentCategory = category;
    
    // Update active category button
    categoryButtons.forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderTasks();
}

// Request notification permission
function requestNotificationPermission() {
    if (!('Notification' in window)) {
        alert('This browser does not support notifications');
        return;
    }
    
    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            notificationsEnabled = true;
            localStorage.setItem('notificationsEnabled', 'true');
            enableNotificationsBtn.textContent = 'Reminders Enabled';
            enableNotificationsBtn.classList.add('active');
        }
    });
}

// Schedule notification for a task
function scheduleNotification(task) {
    if (!notificationsEnabled || !task.dueDate) return;
    
    const now = new Date();
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(9, 0, 0, 0); // Set to 9 AM on due date
    
    // If due date is in the future, schedule notification
    if (dueDate > now) {
        const timeUntilDue = dueDate.getTime() - now.getTime();
        
        setTimeout(() => {
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Task Due Today', {
                    body: task.text,
                    icon: './icons/icon-192x192.png'
                });
            }
        }, timeUntilDue);
    }
}

// Event Listeners
addButton.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        setFilter(btn.dataset.filter);
    });
});

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        setCategory(btn.dataset.category);
    });
});

clearCompletedBtn.addEventListener('click', clearCompleted);

themeToggle.addEventListener('click', toggleDarkMode);

enableNotificationsBtn.addEventListener('click', requestNotificationPermission);

// Check if notifications were previously enabled
if (localStorage.getItem('notificationsEnabled') === 'true') {
    notificationsEnabled = true;
    enableNotificationsBtn.textContent = 'Reminders Enabled';
    enableNotificationsBtn.classList.add('active');
}

// Initialize app
loadTasks();

// Schedule notifications for existing tasks with due dates
if (notificationsEnabled) {
    tasks.forEach(task => {
        if (task.dueDate && !task.completed) {
            scheduleNotification(task);
        }
    });
}