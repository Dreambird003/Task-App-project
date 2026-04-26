document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('task-input');
  const addBtn = document.getElementById('add-btn');
  const taskList = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');
  const taskCount = document.getElementById('task-count');
  const clearCompletedBtn = document.getElementById('clear-completed');

  // State
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  // Initialize
  renderTasks();

  // Event Listeners
  addBtn.addEventListener('click', handleAddTask);
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddTask();
  });
  clearCompletedBtn.addEventListener('click', handleClearCompleted);

  // Functions
  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function handleAddTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false
    };

    tasks.push(newTask);
    saveTasks();
    taskInput.value = '';
    renderTasks();
  }

  function toggleTask(id) {
    tasks = tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    saveTasks();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  }

  function handleClearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
  }

  function updateFooter() {
    const pendingTasks = tasks.filter(task => !task.completed).length;
    
    if (tasks.length === 0) {
      taskCount.textContent = 'No tasks';
      clearCompletedBtn.style.display = 'none';
    } else {
      taskCount.textContent = `${pendingTasks} task${pendingTasks !== 1 ? 's' : ''} pending`;
      
      const hasCompleted = tasks.some(task => task.completed);
      clearCompletedBtn.style.display = hasCompleted ? 'block' : 'none';
    }
  }

  function renderTasks() {
    // Clear current list
    taskList.innerHTML = '';

    // Update empty state visibility
    if (tasks.length === 0) {
      emptyState.classList.remove('hidden');
      taskList.style.display = 'none';
    } else {
      emptyState.classList.add('hidden');
      taskList.style.display = 'flex';
    }

    // Render items
    tasks.forEach(task => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;
      
      // Checkbox
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', `Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`);
      checkbox.addEventListener('change', () => toggleTask(task.id));

      // Task text
      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.text;

      // Delete button
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.setAttribute('aria-label', `Delete task "${task.text}"`);
      deleteBtn.innerHTML = '<i class="ph ph-trash"></i>';
      deleteBtn.addEventListener('click', () => deleteTask(task.id));

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(deleteBtn);
      
      taskList.appendChild(li);
    });

    updateFooter();
  }
});
