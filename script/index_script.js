// JavaScript to toggle the mobile menu visibility
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  // Toggle the 'active' class to show/hide the nav links
  navLinks.classList.toggle("active");
});

// Dropdown Elements
const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector("#dropdownMenu");

// Show dropdown on hover (Desktop)
dropdown.addEventListener("mouseenter", () => {
  if (window.innerWidth > 768) {
    dropdownMenu.parentElement.classList.add("show");
  }
});

// Hide dropdown when leaving the entire dropdown area (Desktop)
dropdown.addEventListener("mouseleave", () => {
  if (window.innerWidth > 768) {
    dropdownMenu.parentElement.classList.remove("show");
  }
});

// Toggle dropdown visibility on click (Mobile)
dropdownToggle.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault(); // Prevent default link behavior
    dropdownMenu.style.display =
      dropdownMenu.style.display === "block" ? "none" : "block";
  }
});

// Close dropdown if clicking outside (Mobile)
document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 768 &&
    !dropdown.contains(e.target) &&
    dropdownMenu.style.display === "block"
  ) {
    dropdownMenu.style.display = "none";
  }
});

var i = 0;
var txt = "If you fail to plan, you plan to fail!"; /* The text */
var speed = 50;
function typeWriter() {
  if (i < txt.length) {
    document.getElementById("demo").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
window.onload = typeWriter;
// Array of image URLs
const imageUrls = [
  "https://i.pinimg.com/736x/95/d8/fc/95d8fcc2eac229713b6177b521c35930.jpg",
  "https://i.pinimg.com/736x/cc/f7/f4/ccf7f473a508cf8230ba5dee2fbe2351.jpg",
  "https://i.pinimg.com/736x/cf/7c/27/cf7c278be6d4cf938798afeb6e912bac.jpg",
  "https://i.pinimg.com/736x/45/49/83/4549838df04924ff3b06edabf257eb53.jpg",
  "https://i.pinimg.com/736x/ff/34/53/ff3453b45011d8e3eb46ae0a2812d760.jpg",
  "https://i.pinimg.com/736x/0c/f2/1d/0cf21dfb3ca1fa004b012320e0e9d8b3.jpg",
  "https://i.pinimg.com/736x/15/93/2f/15932f5412f39b3efdb195719e7564ac.jpg",
  "https://i.pinimg.com/736x/eb/21/f2/eb21f29ee453a88ab5be9e16cbabf776.jpg",
  "https://i.pinimg.com/736x/eb/82/e2/eb82e244a2035c81f1b81e2b0a79720f.jpg",
  "https://i.pinimg.com/736x/a7/e8/82/a7e8827f0219f2a8a6b2425662eef6ff.jpg",
  "https://i.pinimg.com/736x/90/95/ee/9095ee72e0a1ea523791c9009ca198a9.jpg",
  "https://i.pinimg.com/736x/07/b7/55/07b75583856144e2a4558e312a3e76e6.jpg",
  "https://i.pinimg.com/736x/b4/fd/6d/b4fd6d2462173557e9058290320c14ed.jpg",
  "https://i.pinimg.com/736x/5e/96/fb/5e96fbad0d6a658858f5879fc04ae9b5.jpg",
  "https://i.pinimg.com/736x/64/9d/23/649d23aff59c39c4fc7c9051ce2e0138.jpg",
  "https://i.pinimg.com/736x/7c/96/57/7c96573c7e716f3d5bf510c8b971eb0b.jpg",
];
// Array of text lines
const textLines = [
  "Boost Motivation with Inspiring Insights",
  "Manifest Your Future with Crafted Vision Boards",
  "Reflect and Progress with a Time Capsule",
  "Align Your Daily Steps with Your 5-Year Plan",
];
let imageIndex = 0;
let textIndex = 0;
const imageCollage = document.getElementById("image-collage");
const mainText = document.getElementById("main-text");
function updateContent() {
  // Clear previous images
  imageCollage.innerHTML = "";
  // Update images in collage (next 4 images)
  for (let i = 0; i < 4; i++) {
    const img = document.createElement("img");
    img.src = imageUrls[(imageIndex + i) % imageUrls.length];
    img.style.opacity = 0;
    imageCollage.appendChild(img);
    setTimeout(() => {
      img.style.opacity = 1;
    }, 100); // Slight delay for smooth loading
  }

  // Update text with fade-in effect
  mainText.style.opacity = 0; // Hide text initially
  setTimeout(() => {
    mainText.textContent = textLines[textIndex];
    mainText.style.opacity = 1; // Fade in new text
  }, 500);

  // Update text
  mainText.textContent = textLines[textIndex];
  // Increment indices
  imageIndex = (imageIndex + 4) % imageUrls.length;
  textIndex = (textIndex + 1) % textLines.length;
}
// Initial content update
updateContent();
// Set interval to update every 5 seconds
setInterval(updateContent, 5000);

// Smooth Scroll to Features Section
document.getElementById("explore-now").addEventListener("click", function () {
  document.getElementById("features").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("about-link").addEventListener("click", function (e) {
  e.preventDefault(); // Prevent default anchor link behavior
  document.getElementById("features").scrollIntoView({ behavior: "smooth" });
});

// Back to Top Button functionality
let backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTopButton.classList.add("visible");
  } else {
    backToTopButton.classList.remove("visible");
  }
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
