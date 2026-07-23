// ======================================================
// Browser Extension Manager
// Handles theme switching, extension filtering,
// status persistence, search, and extension removal.
// ======================================================

// ======================================================
// DOM ELEMENTS
// ======================================================
const extensionCards = document.querySelectorAll(".extension");

const themeToggle = document.querySelector(".nav-utility-toggle-container");
const themeIcon = document.querySelector(".nav-utility-toggle-container img");

const allButton = document.querySelector(".all-btn");
const activeButton = document.querySelector(".active-btn");
const inactiveButton = document.querySelector(".inactive-btn");

const extensionToggles = document.querySelectorAll(".switch input");
const removeButtons = document.querySelectorAll(".remove-btn");

const searchInput = document.querySelector(".search-input");

const body = document.body;

// ======================================================
// THEME MANAGEMENT
// ======================================================
let isDarkMode = localStorage.getItem("theme") === "dark";

// Apply saved theme
body.classList.toggle("light", !isDarkMode);

if (isDarkMode) {
    themeIcon.src = "./Assets/images/icon-sun.svg";
    themeIcon.alt = "Switch to light mode";
} else {
    themeIcon.src = "./Assets/images/icon-moon.svg";
    themeIcon.alt = "Switch to dark mode";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
    isDarkMode = !isDarkMode;

    body.classList.toggle("light", !isDarkMode);

    if (isDarkMode) {
        themeIcon.src = "./Assets/images/icon-sun.svg";
        themeIcon.alt = "Switch to light mode";
    } else {
        themeIcon.src = "./Assets/images/icon-moon.svg";
        themeIcon.alt = "Switch to dark mode";
    }

    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
});

// ======================================================
// SEARCH & FILTER STATE
// ======================================================
let currentFilter = "all";

// ======================================================
// MAIN DISPLAY FUNCTION
// One function controls what is visible on the page.
// ======================================================
function updateDisplayedCards() {

    const searchValue = searchInput.value.toLowerCase().trim();

    extensionCards.forEach((card) => {

        const extensionTitle = card
            .querySelector(".extension-text-group h3")
            .textContent
            .toLowerCase();

        const extensionDescription = card
            .querySelector(".extension-text-group p")
            .textContent
            .toLowerCase();

        // Search check
        const matchesSearch =
            extensionTitle.includes(searchValue) ||
            extensionDescription.includes(searchValue);

        // Filter check
        let matchesFilter = false;

        if (currentFilter === "all") {
            matchesFilter = true;
        }

        if (currentFilter === "active") {
            matchesFilter = card.dataset.status === "active";
        }

        if (currentFilter === "inactive") {
            matchesFilter = card.dataset.status === "inactive";
        }

        // Show card only if it matches BOTH search and filter
        if (matchesSearch && matchesFilter) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// ======================================================
// SEARCH INPUT
// ======================================================
searchInput.addEventListener("input", () => {
    updateDisplayedCards();
});

// ======================================================
// FILTER BUTTONS
// ======================================================
allButton.addEventListener("click", () => {
    currentFilter = "all";

    activeButton.classList.remove("active-filter");
    inactiveButton.classList.remove("active-filter");
    allButton.classList.add("active-filter");

    updateDisplayedCards();
});

activeButton.addEventListener("click", () => {
    currentFilter = "active";

    allButton.classList.remove("active-filter");
    inactiveButton.classList.remove("active-filter");
    activeButton.classList.add("active-filter");

    updateDisplayedCards();
});

inactiveButton.addEventListener("click", () => {
    currentFilter = "inactive";

    activeButton.classList.remove("active-filter");
    allButton.classList.remove("active-filter");
    inactiveButton.classList.add("active-filter");

    updateDisplayedCards();
});

// ======================================================
// EXTENSION STATUS TOGGLES
// ======================================================
extensionToggles.forEach((toggle) => {
    toggle.addEventListener("change", () => {

        const extensionCard = toggle.closest(".extension");

        // Update card status
        if (toggle.checked) {
            extensionCard.dataset.status = "active";
        } else {
            extensionCard.dataset.status = "inactive";
        }

        // Save status to localStorage
        const extensionId = extensionCard.dataset.id;
        localStorage.setItem(extensionId, extensionCard.dataset.status);

        // Refresh display
        updateDisplayedCards();
    });
});

// ======================================================
// RESTORE SAVED EXTENSION STATES
// ======================================================
extensionCards.forEach((card) => {
    const extensionId = card.dataset.id;
    const savedStatus = localStorage.getItem(extensionId);

    if (savedStatus !== null) {
        card.dataset.status = savedStatus;

        const toggle = card.querySelector(".switch-input");
        toggle.checked = savedStatus === "active";
    }
});

// ======================================================
// REMOVE EXTENSIONS
// Version 1 behavior: remove from the page only.
// ======================================================
removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const extensionCard = button.closest(".extension");
        extensionCard.remove();
    });
});

// ======================================================
// INITIAL PAGE RENDER
// ======================================================
updateDisplayedCards();