const setup = document.getElementById("setup");
const countdown = document.getElementById("countdown");
const locked = document.getElementById("locked");
const unlocked = document.getElementById("unlocked");
const countdownTimer = document.getElementById("countdown-timer");
const timer = document.getElementById("timer");
const messages = document.getElementById("messages");
const goalContent = document.getElementById("goal-content");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const container = document.querySelector(".container");

let todos = [];
let timeLeft = 0;
let interval;

let isCapsuleUnlocked = false;

// Progress Tracker Button Initialization
const progressButton = document.createElement("button");
progressButton.textContent = "Progress Tracker";
progressButton.disabled = true; // Initially disabled
progressButton.onclick = showProgressTracker;
document.body.appendChild(progressButton);

function addTodo() {
  const task = todoInput.value.trim();
  if (task) {
    todos.push({ task, completed: false });
    todoInput.value = "";
    renderTodos();
  }
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const todoItem = document.createElement("div");
    todoItem.className = `todo-item ${todo.completed ? "completed" : ""}`;
    todoItem.innerHTML = `
                    <span>${todo.task}</span>
                    <div class="todo-actions">
                        <button onclick="toggleTodo(${index})">${
      todo.completed ? "Undo" : "Complete"
    }</button>
                        <button onclick="deleteTodo(${index})">Delete</button>
                    </div>
                `;
    todoList.appendChild(todoItem);
  });
}

function lockTimeCapsule() {
  if (todos.length === 0) {
    alert("Please add at least one goal to your to-do list.");
    return;
  }

  const durationInput = parseInt(document.getElementById("duration").value, 10);
  const timeUnit = document.getElementById("time-unit").value;
  const startColor = document.getElementById("startColor").value;
  const endColor = document.getElementById("endColor").value;

  if (isNaN(durationInput) || durationInput <= 0) {
    alert("Please enter a valid duration.");
    return;
  }

  // Convert duration to seconds
  let durationInSeconds;
  switch (timeUnit) {
    case "hours":
      durationInSeconds = durationInput * 3600;
      break;
    case "days":
      durationInSeconds = durationInput * 86400;
      break;
    case "weeks":
      durationInSeconds = durationInput * 604800;
      break;
    default:
      durationInSeconds = durationInput; // seconds
  }

  container.style.background = startColor;
  container.style.transition = `background ${durationInSeconds}s linear`;
  setTimeout(() => {
    container.style.background = endColor;
  }, 100);

  timeLeft = durationInSeconds;
  setup.classList.add("hidden");
  countdown.classList.remove("hidden");

  let countdownValue = 3;
  countdownTimer.textContent = countdownValue;
  const countdownInterval = setInterval(() => {
    countdownValue--;
    countdownTimer.textContent = countdownValue;
    if (countdownValue === 0) {
      clearInterval(countdownInterval);
      countdown.classList.add("hidden");
      lockTimeCapsuleComplete();
    }
  }, 1000);
}

function lockTimeCapsuleComplete() {
  locked.classList.remove("hidden");
  timer.textContent = `${timeLeft}s`;
  interval = setInterval(updateTimer, 1000);
  displayMotivationalMessages();
}

function updateTimer() {
  timeLeft--;
  timer.textContent = `${timeLeft}s`;

  if (timeLeft <= 0) {
    clearInterval(interval);
    unlockTimeCapsule();
  }
}

function displayMotivationalMessages() {
  const motivationalMessages = [
    "Keep going! You can do this!",
    "Every step counts towards your goal!",
    "Stay focused and keep pushing forward!",
    "You're closer than you think!",
    "Believe in yourself!",
  ];

  setInterval(() => {
    if (timeLeft > 0) {
      const randomMessage =
        motivationalMessages[
          Math.floor(Math.random() * motivationalMessages.length)
        ];
      messages.textContent = randomMessage;
    }
  }, 5000);
}

function unlockTimeCapsule() {
  locked.classList.add("hidden");
  unlocked.classList.remove("hidden");
  goalContent.innerHTML = todos
    .map(
      (todo, index) => `
          <div class="todo-item">
            <input type="checkbox" id="goal-${index}" ${
        todo.completed ? "checked" : ""
      } />
            <label for="goal-${index}">${todo.task}</label>
            <input type="text" placeholder="Add reflection or notes..." id="reflection-${index}" />
          </div>
        `
    )
    .join("");
  isCapsuleUnlocked = true;
  progressButton.disabled = false; // Enable Progress Tracker button
}

let hasFinalizeMessageShown = false;
let hasTrackerMessageShown = false;

function finalizeProgress() {
  const checkboxes = document.querySelectorAll(
    "#goal-content input[type='checkbox']"
  );
  const reflections = document.querySelectorAll(
    "#goal-content input[type='text']"
  );

  checkboxes.forEach((checkbox, index) => {
    todos[index].completed = checkbox.checked;
    todos[index].reflection = reflections[index].value.trim();
  });

  const completedTasks = todos.filter((todo) => todo.completed).length;
  const percentage = (completedTasks / todos.length) * 100;

  summary.innerHTML = `
          <p>You have completed ${completedTasks} out of ${
    todos.length
  } goals (${percentage.toFixed(2)}%).</p>
          ${
            percentage >= 75
              ? "<p>🎉 Congratulations! Great job!</p>"
              : "<p>Keep pushing! You can do better next time! 💪</p>"
          }
          <h3>Your Reflections:</h3>
          <ul>
            ${todos
              .map(
                (todo) => `
              <li>
                ${todo.task} - ${todo.completed ? "Completed" : "Incomplete"}
                ${
                  todo.reflection
                    ? `<br/><strong>Reflection:</strong> ${todo.reflection}`
                    : ""
                }
              </li>
            `
              )
              .join("")}
          </ul>
        `;
  summary.classList.remove("hidden");

  // Disable the Finalize Progress button with a message if pressed again
  const finalizeButton = document.querySelector(
    "button[onclick='finalizeProgress()']"
  );
  disableButtonWithMessage(finalizeButton, "finalize");

  // Add Restart Time Capsule button outside the container
  addRestartButton();
}

function showProgressTracker() {
  if (!isCapsuleUnlocked) {
    alert(
      "The progress tracker is available only after the time capsule unlocks."
    );
    return;
  }

  const completedTasks = todos.filter((todo) => todo.completed).length;
  const totalTasks = todos.length;
  const percentage = (completedTasks / totalTasks) * 100;

  const summaryContainer = document.createElement("div");
  summaryContainer.style.padding = "10px";
  summaryContainer.style.background = "#f0f0f0";
  summaryContainer.style.borderRadius = "8px";
  summaryContainer.style.marginTop = "20px";

  summaryContainer.innerHTML = `
    <h3>Your Progress Summary</h3>
      <p>✨ You have completed ${completedTasks} out of ${totalTasks} goals.</p>
      <p>🎯 Progress: ${percentage.toFixed(2)}%</p>
      ${
        percentage >= 75
          ? "<p>🎉 Excellent! Keep up the great work! 🚀</p>"
          : "<p>💡 You can do better next time! Stay focused! 🌟</p>"
      }
      <div class="progress-bar" style="margin: 10px 0; background: #ddd; border-radius: 5px; overflow: hidden;">
        <div style="width: ${percentage}%; background: ${
    percentage >= 75 ? "#4caf50" : "#f44336"
  }; color: white; text-align: center; padding: 5px; border-radius: 5px 0 0 5px;">
          ${percentage.toFixed(2)}%
        </div>
      </div>
    `;
  document.body.appendChild(summaryContainer);

  // Disable the Progress Tracker button with a message if pressed again
  disableButtonWithMessage(progressButton, "tracker");

  // Add Restart Time Capsule button outside the container
  addRestartButton();
}

function addRestartButton() {
  // Check if the button already exists
  if (!document.getElementById("restart-button")) {
    const restartButton = document.createElement("button");
    restartButton.id = "restart-button";
    restartButton.textContent = "Restart Time Capsule";
    restartButton.style.marginTop = "20px";
    restartButton.style.display = "block"; // Ensure it's clearly visible
    restartButton.onclick = restartTimeCapsule;

    // Append the button outside the container
    document.body.appendChild(restartButton);
  }
}

function restartTimeCapsule() {
  location.reload(); // Reloads the page to reset everything
}

function disableButtonWithMessage(button, messageKey) {
  if (!button.disabled) {
    button.disabled = true;

    // Show a message only on subsequent clicks
    if (messageKey === "finalize" && !hasFinalizeMessageShown) {
      hasFinalizeMessageShown = true;
      alert(
        "The Finalize Progress button is a one-time action. Please proceed with caution, as restarting the Time Capsule will be required to make any further changes."
      );
    } else if (messageKey === "tracker" && !hasTrackerMessageShown) {
      hasTrackerMessageShown = true;
      alert(
        "The Progress Tracker button is a one-time action. Please proceed with caution, as restarting the Time Capsule will be required to make any further changes."
      );
    }
  }
}
