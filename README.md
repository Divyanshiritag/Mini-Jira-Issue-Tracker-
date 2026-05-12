# Mini Jira Board

A Kanban-style issue tracking application inspired by Jira, built using ReactJS.

## Features

- Create, edit, and delete tasks
- Drag and drop tasks between columns
- Reorder tasks inside the same column
- Filter tasks by priority
- Filter tasks by assignee
- Undo last delete action
- Persistent task storage using LocalStorage
- Responsive design for mobile and desktop

---

## Tech Stack

- ReactJS
- Tailwind CSS
- dnd-kit

---

## Project Structure

src/
- components/
- Board.jsx
- Column.jsx
- TaskCard.jsx
- Header.jsx
- Filters.jsx
- TaskModal.jsx

---

## My Approach

I structured the application using reusable React components and centralized task state management in App.jsx.

The board is divided into three workflow stages:
- Todo
- In Progress
- Done

For drag-and-drop functionality, I used dnd-kit because it provides flexible and smooth interactions.

Filtering is implemented using derived state instead of modifying the original tasks array, which keeps the data predictable and easier to maintain.

Task data is persisted using LocalStorage so that refreshing the page does not lose the current board state.

---

## Edge Cases Handled

- Drag-and-drop remains stable during quick task movements
- Filters update dynamically after task edits or deletions
- Tasks remain persisted after page refresh
- Responsive layout works across different screen sizes

---

## Trade-offs

- LocalStorage was used instead of a backend/database to keep the project lightweight and frontend-focused.
- Real-time collaboration and authentication were not implemented due to time constraints.

---

## Improvements I Would Add With More Time

- Backend integration with database persistence
- User authentication
- Multiple boards/projects
- Real-time collaboration
- Better animations and accessibility improvements
- Activity history tracking
- Dark/light mode toggle

---

## Installation

```bash
npm install
npm run dev
```

---

