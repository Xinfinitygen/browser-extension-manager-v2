# Browser Extension Manager V2

A modern browser extension management dashboard built with vanilla HTML, CSS, and JavaScript.

Version 2 goes beyond the original Frontend Mentor challenge by introducing new user experience improvements, persistent application state, and additional functionality that transforms the project into a more complete frontend application rather than a simple UI recreation.

---

## Overview

The Browser Extension Manager allows users to manage a collection of browser extensions through an intuitive interface.

Users can:

- Enable or disable extensions
- Remove extensions from the main dashboard
- Restore removed extensions from a dedicated management panel
- Search extensions in real time
- Filter extensions by status
- Switch between Dark and Light themes
- Return to the same application state after refreshing the page

All user interactions are persisted using Local Storage.

---

## Why Version 2?

Instead of reproducing the original challenge exactly, this version focuses on improving the overall user experience.

Some notable improvements include:

- Dedicated Removed Extensions side panel instead of cluttering the main dashboard
- Persistent theme preference
- Persistent extension status
- Persistent removed extensions
- Instant search filtering
- Improved responsive layout
- Better component organization
- Cleaner UI interactions
- More maintainable code structure

The goal was to build something that feels closer to a real product than a coding challenge submission.

---

## Features

### Extension Management

- Remove extensions
- Restore removed extensions
- Toggle Active/Inactive status
- Status persistence

### Search

- Real-time extension search
- Searches by extension name
- Searches by extension description

### Filtering

- View All extensions
- View Active extensions
- View Inactive extensions

### Theme

- Dark mode
- Light mode
- Theme preference saved automatically

### Responsive Design

Optimized for:

- Desktop
- Laptop
- Tablet
- Mobile devices

---

## Built With

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage API

---

## What I Learned

This project became an exercise in building application logic rather than simply styling components.

Throughout development I practiced:

- Managing UI state
- Working with Local Storage
- Dynamic DOM manipulation
- Search algorithms
- Component-based thinking using Vanilla JavaScript
- Responsive layout architecture
- Writing scalable and maintainable code

---

## Future Improvements

Potential features for a future version include:

- Drag-and-drop extension sorting
- Categories and tags
- Favorites section
- Usage analytics
- Extension installation flow
- Keyboard shortcuts
- Animations and transitions
- Accessibility improvements

---

## Screenshots

### Main Dashboard

The redesigned Browser Extension Manager interface featuring dark/light theme support, real-time filtering, search functionality, extension status persistence, and a fully responsive layout.

![Browser Extension Manager V2 Dashboard](image.png)

---

### Removed Extensions Side Panel

A custom slide-out panel designed specifically for Version 2, allowing users to manage removed extensions without disrupting the main dashboard. Extensions can be restored instantly while maintaining a clean and uncluttered interface.

![Removed Extensions Side Panel](image-1.png)
---

## Live Demo

**Live Site:** https://xinfinitygen.github.io/browser-extension-manager-v2/

---

## Repository

```bash
git clone <repository-url>
```

---

## Run Locally

Clone the project

```bash
git clone <repository-url>
```

Open the project folder.

Run the project using Live Server or any local development server.

---

## Folder Structure

```
Browser-Extension-Manager-V2/
│
├── Assets/
│   ├── images/
│   └── fonts/
│
├── styles/
│   └── styles.css
│
├── script.js
├── index.html
└── README.md
```

---

## Acknowledgements

The original UI concept was inspired by the Frontend Mentor Browser Extension Manager challenge.

Version 2 redesigns several interactions and introduces additional functionality to create a more complete user experience.

---

## Author

**Okechukwu Ezekiel**

GitHub:
https://github.com/Xinfinitygen