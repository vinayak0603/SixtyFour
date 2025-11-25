## 🚀 Installation & Setup

Follow these steps to get a copy of the project up and running on your local machine.

### Prerequisites

You must have **Node.js** and **npm** installed on your system.

### Steps

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/vinayak0603/SixtyFour.git](https://github.com/vinayak0603/SixtyFour.git)
    ```

2.  **Navigate into the project directory:**
    ```bash
    cd client
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm start
    ```
    The application will typically open in your browser at `http://localhost:5173`.

---

## 🔒 Default Login Credentials

Use the following credentials to access the application after installation:

| Field | Value |
| :--- | :--- |
| **Email** | `vinayakandhere4@gmail.com` |
| **Password** | `admin123` |

---

## 🛠 Tech Stack

The project is built using the following core technologies:

| Category | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18 |
| **Routing** | React Router DOM |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |

---

## ✨ Key Features

* **Secure User Authentication:** Implements protected routes for secure data access.
* **Multi-Dataset Support:** Capable of handling and presenting data from various sources (currently includes India and IMF data).
* **Search & Pagination:** Efficient data exploration with powerful search functionality and pagination for large datasets.
* **Responsive Design:** Optimized user interface that looks great on all screen sizes.

---

## 📁 Project Structure

The source directory (`src/`) is logically organized for maintainability:

```text
src/
├── components/
│   ├── auth/           # Login & protected routes
│   ├── catalogue/      # Data catalog components
│   └── layout/         # Header & sidebar
├── contexts/           # React contexts for state management
├── hooks/              # Custom React hooks
└── utils/              # Helper functions and utility code
