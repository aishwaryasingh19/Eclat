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
