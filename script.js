// ======================================================
// Browser Extension Manager V2
// Theme • Search • Filter • Remove • Restore • Drawer
// ======================================================

// ======================================================
// DOM ELEMENTS
// ======================================================

const body = document.body;

const extensionCards = document.querySelectorAll(".extension");

const heroContainer = document.querySelector(".hero-container");

const removedContainer = document.querySelector(".removed-container");

const searchInput = document.querySelector(".search-input");

const allButton = document.querySelector(".all-btn");
const activeButton = document.querySelector(".active-btn");
const inactiveButton = document.querySelector(".inactive-btn");

const themeToggle = document.querySelector(".nav-utility-toggle-container");
const themeIcon = document.querySelector(".nav-utility-toggle-container img");

const extensionToggles = document.querySelectorAll(".switch-input");

const removeButtons = document.querySelectorAll(".remove-btn");

// Drawer
const drawer = document.querySelector(".removed-drawer");
const overlay = document.querySelector(".drawer-overlay");
const drawerButton = document.querySelector(".removed-btn");
const closeDrawer = document.querySelector(".close-drawer");
const removedCount = document.querySelector(".removed-count");

// ======================================================
// LOCAL STORAGE HELPERS
// ======================================================

function getRemovedExtensions() {

    return JSON.parse(
        localStorage.getItem("removedExtensions")
    ) || [];

}

function saveRemovedExtensions(list) {

    localStorage.setItem(
        "removedExtensions",
        JSON.stringify(list)
    );

}

// ======================================================
// THEME
// ======================================================

let isDarkMode =
    localStorage.getItem("theme") === "dark";

body.classList.toggle("light", !isDarkMode);

updateThemeIcon();

function updateThemeIcon() {

    if (isDarkMode) {

        themeIcon.src =
            "./Assets/images/icon-sun.svg";

        themeIcon.alt =
            "Switch to light mode";

    }

    else {

        themeIcon.src =
            "./Assets/images/icon-moon.svg";

        themeIcon.alt =
            "Switch to dark mode";

    }

}

themeToggle.addEventListener("click", () => {

    isDarkMode = !isDarkMode;

    body.classList.toggle("light", !isDarkMode);

    localStorage.setItem(
        "theme",
        isDarkMode ? "dark" : "light"
    );

    updateThemeIcon();

});

// ======================================================
// FILTER STATE
// ======================================================

let currentFilter = "all";

// ======================================================
// RESTORE ACTIVE / INACTIVE STATES
// ======================================================

extensionCards.forEach((card) => {

    const id = card.dataset.id;

    const savedStatus =
        localStorage.getItem(id);

    if (savedStatus !== null) {

        card.dataset.status = savedStatus;

        card.querySelector(".switch-input").checked =
            savedStatus === "active";

    }

});

// ======================================================
// UPDATE REMOVED BADGE
// ======================================================

function updateRemovedBadge() {

    const removed =
        getRemovedExtensions();

    removedCount.textContent =
        removed.length;

}

// ======================================================
// DISPLAY FUNCTION
// ======================================================

function updateDisplayedCards() {

    const removed =
        getRemovedExtensions();

    const search =
        searchInput.value
        .toLowerCase()
        .trim();

    extensionCards.forEach((card) => {

        const id =
            card.dataset.id;

        const title =
            card.querySelector("h3")
            .textContent
            .toLowerCase();

        const description =
            card.querySelector("p")
            .textContent
            .toLowerCase();

        const matchesSearch =
            title.includes(search) ||
            description.includes(search);

        let matchesFilter = true;

        if (currentFilter === "active") {

            matchesFilter =
                card.dataset.status === "active";

        }

        if (currentFilter === "inactive") {

            matchesFilter =
                card.dataset.status === "inactive";

        }

        const isRemoved =
            removed.includes(id);

        if (isRemoved) {

            removedContainer.appendChild(card);

            card.style.display = "block";

            const button =
                card.querySelector(".remove-btn");

            button.textContent =
                "Restore";

            button.dataset.action =
                "restore";

        }

        else {

            heroContainer.appendChild(card);

            const button =
                card.querySelector(".remove-btn");

            button.textContent =
                "Remove";

            button.dataset.action =
                "remove";

            card.style.display =
                matchesSearch &&
                matchesFilter
                    ? "block"
                    : "none";

        }

    });

    updateRemovedBadge();

}

// ======================================================
// SEARCH
// ======================================================

searchInput.addEventListener("input", () => {

    updateDisplayedCards();

});

// ======================================================
// FILTER BUTTONS
// ======================================================

allButton.addEventListener("click", () => {

    currentFilter = "all";

    allButton.classList.add("active-filter");
    activeButton.classList.remove("active-filter");
    inactiveButton.classList.remove("active-filter");

    updateDisplayedCards();

});

activeButton.addEventListener("click", () => {

    currentFilter = "active";

    activeButton.classList.add("active-filter");
    allButton.classList.remove("active-filter");
    inactiveButton.classList.remove("active-filter");

    updateDisplayedCards();

});

inactiveButton.addEventListener("click", () => {

    currentFilter = "inactive";

    inactiveButton.classList.add("active-filter");
    allButton.classList.remove("active-filter");
    activeButton.classList.remove("active-filter");

    updateDisplayedCards();

});

// ======================================================
// STATUS TOGGLES
// ======================================================

extensionToggles.forEach((toggle) => {

    toggle.addEventListener("change", () => {

        const card = toggle.closest(".extension");

        card.dataset.status =
            toggle.checked
                ? "active"
                : "inactive";

        localStorage.setItem(
            card.dataset.id,
            card.dataset.status
        );

        updateDisplayedCards();

    });

});

// ======================================================
// REMOVE / RESTORE
// ======================================================

removeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card =
            button.closest(".extension");

        const id =
            card.dataset.id;

        let removed =
            getRemovedExtensions();

        if (button.dataset.action === "restore") {

            removed =
                removed.filter(item => item !== id);

            saveRemovedExtensions(removed);

            updateDisplayedCards();

            return;

        }

        if (!removed.includes(id)) {

            removed.push(id);

            saveRemovedExtensions(removed);

        }

        updateDisplayedCards();

    });

});

// ======================================================
// DRAWER
// ======================================================

function openDrawer() {

    drawer.classList.add("active");
    overlay.classList.add("active");

}

function closeDrawerPanel() {

    drawer.classList.remove("active");
    overlay.classList.remove("active");

}

drawerButton.addEventListener("click", openDrawer);

closeDrawer.addEventListener("click", closeDrawerPanel);

overlay.addEventListener("click", closeDrawerPanel);

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeDrawerPanel();

    }

});

// ======================================================
// INITIAL PAGE RENDER
// ======================================================

allButton.classList.add("active-filter");

updateDisplayedCards();