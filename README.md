# NoteSpace — User Notes Management App

A feature-rich client-side notes management application built with **HTML5, CSS3, and vanilla JavaScript**. The project demonstrates CRUD operations, LocalStorage persistence, modular JavaScript, dynamic DOM rendering, filtering, sorting, and responsive UI design.

## Live Demo
https://aarya849.github.io/user-notes-management-app/

## Features

- Create, edit, and delete notes
- Persistent notes using browser LocalStorage
- Real-time search across title, content, category, and tags
- Pin important notes
- Favorite notes
- Custom categories
- Category-based filtering
- Filter views for all, pinned, and favorite notes
- Sort by recently updated, creation date, or title
- Undo recently deleted note
- Dark/light theme with saved preference
- Editable workspace profile
- Form validation
- Character counter
- Responsive layout for desktop, tablet, and mobile
- Dynamic statistics dashboard
- Keyboard shortcut: `Ctrl + K` to focus search

## Tech Stack

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **DOM Manipulation**
- **LocalStorage**

## Architecture

The JavaScript is separated into focused modules:

```text
js/
├── storage.js  # LocalStorage read/write operations
├── notes.js    # Note creation, filtering, sorting and business logic
├── ui.js       # Rendering and UI helper functions
└── app.js      # Application state and event handling
```

This separation keeps storage, business logic, UI rendering, and application behavior easier to maintain.

## Data Persistence

The application stores notes, categories, profile information, and theme preferences in LocalStorage.

Each note contains:

```text
id
title
content
category
tags
pinned
favorite
createdAt
updatedAt
```

No backend or external database is required.

## Project Structure

```text
user-notes-management-app/
│
├── assets/
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── notes.js
│   ├── storage.js
│   └── ui.js
│
├── index.html
└── README.md
```

## Running Locally

No npm installation is required.

1. Clone the repository:

```bash
git clone https://github.com/aarya849/user-notes-management-app.git
```

2. Open the project folder in VS Code.

3. Open `index.html` with a browser or use the VS Code Live Server extension.

## Key Learning Outcomes

This project demonstrates practical frontend development concepts including:

- CRUD operations
- JavaScript objects and arrays
- Event-driven programming
- DOM manipulation
- State management with JavaScript
- LocalStorage
- Search and filtering algorithms
- Sorting
- Modular code organization
- Form validation
- Responsive CSS
- Theme persistence

## Future Improvements

- User authentication
- Cloud synchronization
- Rich text editing
- Drag-and-drop note organization
- Export notes to JSON/PDF
- Backend API integration
- Offline-first Progressive Web App support

## Author

**Aarya Sharma**

GitHub: https://github.com/aarya849
