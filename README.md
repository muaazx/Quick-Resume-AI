# Quick Resume

Quick Resume is a full-stack web application designed to help users quickly and easily build professional resumes. It features a modern tech stack utilizing Next.js for both frontend and backend APIs, integrated with MongoDB for data persistence and Clerk for secure authentication. The application also integrates Google Generative AI to potentially assist users with drafting their resume content.

## 🏗 Architecture Diagram

The application follows a modern serverless architecture pattern using Next.js App Router.

```mermaid
graph TD
    Client[Client Browser] -->|HTTP Requests| NextJS[Next.js App Router]
    
    subgraph Frontend [Frontend Architecture]
        NextJS --> Pages[Pages & Layouts]
        Pages --> Components[React Components]
        Components --> UI[Shadcn UI / Tailwind CSS]
        Pages --> Forms[React Hook Form + Zod]
    end
    
    subgraph Backend [Backend & API]
        NextJS --> APIRoutes[Next.js API Routes / Server Actions]
        APIRoutes --> Lib[Lib / Utils]
    end
    
    subgraph External Services
        Client -->|Auth| Clerk[Clerk Authentication]
        APIRoutes -->|Auth Verification| Clerk
        APIRoutes -->|Database Operations| Mongoose[Mongoose ORM]
        Mongoose --> MongoDB[(MongoDB Database)]
        APIRoutes -->|AI Content| GenAI[Google Generative AI]
    end
```

## 👥 Team Roles & Responsibilities

To effectively build Quick Resume, the project was divided among our three group members. Here is the detailed breakdown of who did what, including the specific folders and files each member owned:

🎨 1. Frontend Developer (UI/UX & Client Logic)
**Assigned Folders & Files:** 
*   `app/` (Pages, layouts, and routing views)
*   `frontend/components/` (UI components, forms, and dialogs)
*   `frontend/context/` (React Context for global state)
*   `frontend/validations/` (Zod schemas)
*   `tailwind.config.ts`

**Detailed Work:**
*   **Visual Interface:** Built the entire frontend visual experience of Quick Resume using **Tailwind CSS**.
*   **Components & State:** Created and assembled reusable React components (buttons, dropdowns, inputs) utilizing **Radix UI / shadcn**. Managed client-side state dynamically using React Context (`frontend/context/`).
*   **Form Handling:** Implemented the complex multi-step resume builder forms. Integrated **React Hook Form** to manage input state and paired it with the Zod schemas from `frontend/validations/` to ensure all user data was strictly validated before submission.
*   **Rich Text:** Integrated and configured `react-quill` to allow users to write formatted descriptions for their experiences and projects.

### ⚙️ 2. Backend Developer (API & Integrations)
**Assigned Folders & Files:** 
*   `backend/actions/` (`resume.actions.ts`, `gemini.actions.ts`, `user.actions.ts`)
*   `middleware.ts`

**Detailed Work:**
*   **Server Logic:** Handled the core server-side operations. Wrote all the Next.js Server Actions inside `backend/actions/` to process requests from the frontend, acting as the secure bridge that mutates and fetches data.
*   **Authentication:** Integrated **Clerk Authentication** (`@clerk/nextjs`). Set up the auth flows and secured protected application routes using `middleware.ts`.
*   **AI Integration:** Developed the logic inside `gemini.actions.ts`, successfully integrating the **Google Generative AI API**. This powered the application's smart features, allowing users to generate professional summaries and bullet points automatically.

### 🗄️ 3. Database Architect (MongoDB & Data Models)
**Assigned Folders & Files:** 
*   `database/models/` (`project.model.ts`, `skill.model.ts`, `experience.model.ts`, `language.model.ts`, etc.)
*   `database/mongoose.ts`

**Detailed Work:**
*   **Data Architecture:** Designed the overall database schema to represent a complex resume structure in MongoDB.
*   **Mongoose Schemas:** Authored the precise Mongoose models inside the `database/models/` directory. Defined the fields, data types, required parameters, and default values for every entity (Experiences, Skills, Projects, Languages).
*   **Database Connectivity:** Wrote and managed `database/mongoose.ts` to establish and cache the MongoDB connection, ensuring the application handles database pooling correctly in a serverless Next.js environment.
*   **Query Optimization:** Ensured that the models were structured efficiently so the backend actions could quickly query, populate, and save resume data without performance bottlenecks.

---

## 📂 Code Structure Explanation

The project uses the Next.js `app` directory structure, keeping frontend pages, UI components, and backend logic organized and co-located where appropriate.

### 1. Frontend (UI & Views)
*   **`app/`**: The core of the Next.js frontend. It contains the routing logic, pages (views), and layouts. React Server Components and Client Components are used here to render the application.
*   **`frontend/components/`**: Reusable React components. This includes generic UI components (like buttons, dialogs, dropdowns powered by Radix UI and styled with Tailwind CSS) as well as feature-specific components used across the app.
*   **Styling**: The app uses **Tailwind CSS** for responsive, utility-first styling. **Tailwind-merge** and **clsx** are used for dynamic class name construction.

### 2. Backend (API & Server Logic)
*   **Next.js Server Actions / API Routes**: Next.js allows backend logic to reside within the same repository. API endpoints or Server Actions handle business logic, data fetching, and mutations safely on the server.
*   **`lib/`**: Contains utility functions and core backend setup.
    *   **`database/mongoose.ts`**: Handles the connection logic to the MongoDB database, ensuring a single connection instance in serverless environments.

### 3. Database (Models & Schema)
*   **`database/models/`**: Contains Mongoose schemas that define how data is structured in MongoDB.
    *   *Examples*: `skill.model.ts`, `project.model.ts`, `experience.model.ts`, `language.model.ts`. These represent the building blocks of a user's resume.

### 4. Key Functionalities & Integrations
*   **Authentication**: Managed by **Clerk** (`@clerk/nextjs`). It provides secure user sign-up, sign-in, and session management.
*   **Form Handling & Validation**: **React Hook Form** paired with **Zod** provides robust and type-safe form validation for user inputs when creating resumes.
*   **Rich Text Editing**: Integrates **React Quill** (`react-quill`) for rich text input fields, allowing users to format descriptions (e.g., in their experience section).
*   **AI Integration**: Utilizes `@google/generative-ai` to bring intelligent features, such as smart suggestions for resume bullet points or summaries.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB connection string
- Clerk API keys

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables in `.env.local` (Clerk, MongoDB, and Gemini keys).
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack Distribution by Member

Here is the exact breakdown of the technologies used in the project, divided by the team member who implemented and maintained them within their respective files and folders:

### 1. Frontend Developer 
*   **Core Frameworks:** React 18, Next.js 14 (Client Components)
*   **Styling & UI:** Tailwind CSS, Radix UI (`@radix-ui/react-*`), `lucide-react` (Icons)
*   **Form Management & Validation:** React Hook Form (`react-hook-form`), Zod (`zod`), `@hookform/resolvers`
*   **Rich Text Editor:** React Quill (`react-quill`)
*   **Primary Files/Folders:**
    *   `app/` (Frontend routes and UI layouts)
    *   `frontend/components/` (shadcn UI components)
    *   `tailwind.config.ts`, `postcss.config.mjs` (Styling config)
    *   `frontend/validations/` (Zod validation schemas)

### 2. Backend Developer 
*   **Core Frameworks:** Next.js 14 (Server Actions & API Routes)
*   **Authentication & Security:** Clerk (`@clerk/nextjs`, `@clerk/themes`)
*   **AI Integration:** Google Generative AI (`@google/generative-ai`)
*   **Primary Files/Folders:**
    *   `backend/actions/resume.actions.ts` (Core resume CRUD logic)
    *   `backend/actions/gemini.actions.ts` (AI integration logic)
    *   `backend/actions/user.actions.ts` (User data handling)
    *   `middleware.ts` (Clerk route protection)

### 3. Database Architect 
*   **Core Database:** MongoDB (NoSQL Database)
*   **ORM / ODM:** Mongoose (`mongoose`, `mongodb`)
*   **Primary Files/Folders:**
    *   `database/mongoose.ts` (MongoDB connection and pooling logic)
    *   `database/models/project.model.ts` (Project schema)
    *   `database/models/skill.model.ts` (Skill schema)
    *   `database/models/experience.model.ts` (Experience schema)
    *   `database/models/language.model.ts` (Language schema)
