const boardContainer = document.getElementById("board-container");
const dropArea = document.getElementById("drop-area");
const imageUpload = document.getElementById("image-upload");

// Add Image Button: Directs user to drag-and-drop area
document.getElementById("add-image").addEventListener("click", () => {
  imageUpload.click(); // Simulates a click on the file input
});

// Add a text goal to the board with delete functionality
document.getElementById("add-text").addEventListener("click", () => {
  const text = prompt("Enter your goal:");
  if (text) {
    const textWrapper = document.createElement("div");
    textWrapper.style.position = "relative";
    textWrapper.classList.add("goal-wrapper");

    const textDiv = document.createElement("p");
    textDiv.textContent = text;
    textWrapper.appendChild(textDiv);

    // Add delete icon
    const deleteIcon = document.createElement("div");
    deleteIcon.classList.add("delete-icon");
    deleteIcon.textContent = "×";
    deleteIcon.addEventListener("click", () => textWrapper.remove());
    textWrapper.appendChild(deleteIcon);

    boardContainer.appendChild(textWrapper);
  }
});

// Add Image to Vision Board
function addImage(src) {
  const imgWrapper = document.createElement("div");
  imgWrapper.style.position = "relative";

  const img = document.createElement("img");
  img.src = src;
  img.alt = "Vision Board Image";
  imgWrapper.appendChild(img);

  // Add delete icon
  const deleteIcon = document.createElement("div");
  deleteIcon.classList.add("delete-icon");
  deleteIcon.textContent = "×";
  deleteIcon.addEventListener("click", () => imgWrapper.remove());
  imgWrapper.appendChild(deleteIcon);

  boardContainer.appendChild(imgWrapper);
}

// Handle Image Upload
function handleFiles(files) {
  Array.from(files).forEach((file) => {
    const reader = new FileReader();
    reader.onload = (e) => addImage(e.target.result);
    reader.readAsDataURL(file);
  });
}

// Drag-and-Drop Events
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.style.backgroundColor = "#f5f5f5";
});

dropArea.addEventListener("dragleave", () => {
  dropArea.style.backgroundColor = "#f9f9f9";
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.style.backgroundColor = "#f9f9f9";
  handleFiles(e.dataTransfer.files);
});

// Click to Upload
dropArea.addEventListener("click", () => imageUpload.click());
imageUpload.addEventListener("change", () => handleFiles(imageUpload.files));

// Clear Board
document.getElementById("clear-board").addEventListener("click", () => {
  boardContainer.innerHTML = "";
});
