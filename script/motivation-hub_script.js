let goalDuration = 0;
let progressData = [];
let progressBarValue = 0; // Value for the progress bar

// Check if there's any saved goal and progress
function loadGoal() {
  const savedGoal = localStorage.getItem("goalDuration");
  if (savedGoal) {
    goalDuration = parseInt(savedGoal);
    document.getElementById(
      "goal-message"
    ).textContent = `Your goal is set for ${goalDuration} month(s).`;
  }

  const savedProgress = localStorage.getItem("progressData");
  if (savedProgress) {
    progressData = JSON.parse(savedProgress);
    progressBarValue = progressData[progressData.length - 1]?.progress || 0; // Set the last saved progress to the bar
    updateChart();
    updateProgressBar(progressBarValue);
  }

  generateCalendar();
}

// Set the goal duration
function setGoal() {
  goalDuration = parseInt(document.getElementById("goal-duration").value);
  localStorage.setItem("goalDuration", goalDuration);
  document.getElementById(
    "goal-message"
  ).textContent = `Your goal is set for ${goalDuration} month(s).`;

  // Initialize the progressData array
  progressData = [];
  localStorage.setItem("progressData", JSON.stringify(progressData));

  progressBarValue = 0;
  updateProgressBar(progressBarValue);

  updateChart();
  generateCalendar();
}

// Update the progress bar visually
function updateProgressBar(value) {
  const progressBar = document.getElementById("progress-bar");
  progressBar.style.width = `${value}%`;

  // Change color of the progress bar based on the value
  if (value < 30) {
    progressBar.style.backgroundColor = "red";
  } else if (value < 70) {
    progressBar.style.backgroundColor = "yellow";
  } else {
    progressBar.style.backgroundColor = "green";
  }
}

// Update the progress based on user's input (closer or away)
function updateProgress(isCloser) {
  const date = new Date().toLocaleDateString();
  const lastProgress =
    progressData.length > 0
      ? progressData[progressData.length - 1].progress
      : 0;
  const newProgress = isCloser
    ? Math.min(lastProgress + 10, 100)
    : Math.max(lastProgress - 10, 0);

  const progressEntry = { date, progress: newProgress };
  progressData.push(progressEntry);

  localStorage.setItem("progressData", JSON.stringify(progressData));

  document.getElementById("progress-feedback").textContent = isCloser
    ? "Great job! You are closer to your goal."
    : "Oops! You are moving away from your goal. Try again tomorrow.";

  updateProgressBar(newProgress);
  updateChart();
  generateCalendar();
}

// Generate the calendar dynamically
function generateCalendar() {
  const calendarElement = document.getElementById("calendar");
  calendarElement.innerHTML = ""; // Clear the calendar before generating it

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth(); // Current month
  const currentYear = currentDate.getFullYear(); // Current year
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const numberOfDaysInMonth = lastDayOfMonth.getDate(); // Number of days in the month

  // Create empty cells for days before the first day
  const startDay = firstDayOfMonth.getDay(); // The day of the week the month starts on
  for (let i = 0; i < startDay; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.classList.add("calendar-day");
    calendarElement.appendChild(emptyCell);
  }

  // Create cells for each day of the month
  for (let day = 1; day <= numberOfDaysInMonth; day++) {
    const dayCell = document.createElement("div");
    dayCell.classList.add("calendar-day");
    dayCell.textContent = day;

    // Check if there's a progress entry for the day
    const progressEntry = progressData.find(
      (entry) => new Date(entry.date).getDate() === day
    );
    if (progressEntry) {
      if (progressEntry.progress >= 80) {
        dayCell.classList.add("closer");
      } else if (progressEntry.progress <= 20) {
        dayCell.classList.add("away");
      } else {
        dayCell.classList.add("no-update");
      }
    }

    dayCell.addEventListener("click", () => {
      const isCloser = confirm(
        "Did you make progress today? Click 'OK' for closer, 'Cancel' for away."
      );
      updateProgress(isCloser);
    });

    calendarElement.appendChild(dayCell);
  }
}

// Update the line chart with progress data
function updateChart() {
  const ctx = document.getElementById("progress-chart").getContext("2d");
  const labels = progressData.map((entry) => entry.date);
  const data = progressData.map((entry) => entry.progress);

  const progressChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Progress Over Time",
          data: data,
          borderColor: "#4caf50",
          fill: false,
          tension: 0.1,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          title: {
            display: true,
            text: "Date",
          },
        },
        y: {
          min: 0,
          max: 100,
          title: {
            display: true,
            text: "Progress (%)",
          },
        },
      },
    },
  });
}

// Load the saved goal and progress when the page loads
window.onload = loadGoal;
