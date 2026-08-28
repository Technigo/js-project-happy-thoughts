# Happy Thoughts Frontend Application

Netlify: https://carolina-happy-thoughts.netlify.app/

This project is the frontend client for the **Happy Thoughts** application, built using **React**, **React Router**, and styled with **Styled Components**[cite: 8]. It provides user authentication (signup and login), a centralized state management system via **Zustand**[cite: 10], and a reactive interface to view, create, like, edit, and delete thoughts[cite: 11, 12, 13, 14].

## 🚀 Key Features

*   **User Management:**
    *   **Signup & Login:** Dedicated forms to create accounts or authenticate sessions, with error handling and feedback[cite: 13, 14, 23, 25].
    *   **Persistence:** Uses `localStorage` to persist sessions, with protected routes to prevent unauthenticated access[cite: 13, 14, 21].
    *   **Navigation:** Authenticated users have access to a Navbar for profile status and quick logout functionality[cite: 20].
*   **Happy Thoughts Management:**
    *   **Feed Display:** Fetches and displays a list of happy thoughts. Each entry shows the message, author, and relative timestamp (using `moment`)[cite: 11, 27].
    *   **Interactive Actions:** Users can "like" thoughts, edit their own thoughts, or delete thoughts they authored[cite: 11].
*   **UI & Experience:**
    *   **Responsive Design:** Configuration supporting mobile, tablet, and desktop breakpoints via Styled Components[cite: 9, 15, 16].
    *   **Reusable Components:** Includes standardized inputs (`FormInput`), buttons with multiple variants, cards, and loading indicators (`Loader`)[cite: 15, 16, 18, 19].
*   **State Management:**
    *   Forms use **Zustand** stores (`useFormStore`) to handle inputs, submission states, and error messaging consistently[cite: 10, 24, 26].

## 🛠 Tech Stack

*   **Frontend Library:** React
*   **Routing:** React Router DOM[cite: 8]
*   **Styling:** Styled Components[cite: 8]
*   **State Management:** Zustand[cite: 10]
*   **Utilities:** `moment` (date formatting)[cite: 27]

## 📂 Component & Page Architecture

*   **App Root (`App.jsx`):** Configures global styles, themes, and route hierarchies[cite: 8].
*   **Pages:**
    *   `Home.jsx`: Landing introduction[cite: 12].
    *   `Login.jsx` & `Signup.jsx`: Authentication views[cite: 13, 14].
    *   `HappyThoughts.jsx`: Main authenticated timeline with CRUD operations[cite: 11].
*   **Components:**
    *   `Form.jsx`: Handles creation of new thoughts with character limiting and validation[cite: 22].
    *   `Navbar.jsx`: Manages user status and authentication sessions[cite: 20].
    *   `FormInput.jsx`: A flexible component handling text areas and standard inputs[cite: 18].
    *   `Loader.jsx`: A CSS-animated loading indicator[cite: 19].

## ⚙️ Setup & Configuration

1.  **Clone the repository.**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
