# Redux Toolkit Todo App

A simple, interactive Todo application built to learn and practice the core concepts of Redux Toolkit within a React application.

## 🚀 Features

- **Add Todos:** Users can type into the input field to create new tasks.
- **Delete Todos:** Users can remove tasks from the list by clicking the delete button.
- **Global State Management:** The state of the todos is managed entirely through Redux Toolkit, demonstrating how data flows outside of local component state.

## 🧠 What I Learned

Building this project provided hands-on experience with the modern Redux workflow:

- **Store Configuration:** Setting up the global application store using `configureStore`.
- **Redux Slices:** Using `createSlice` to bundle initial state, reducers, and auto-generated action creators in one place.
- **Dispatching Actions:** Connecting UI components to trigger state changes using the `useDispatch` hook.
- **Reading State:** Accessing global data inside components using the `useSelector` hook.
- **Immutability:** Understanding how Redux Toolkit uses Immer under the hood to allow writing "mutating" logic safely in reducers.

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`), React-Redux
- **Styling:** Vanilla CSS

## 💻 Getting Started

To run this project locally, follow these steps:

1. Navigate to the project folder.
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```