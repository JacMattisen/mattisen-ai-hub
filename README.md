# Mattisen AI Hub

A modern, bilingual (**DE / EN**) B2B & Public Sector AI Assistant showcase built with **Angular** and **TypeScript**. 

This project simulates a real-world enterprise portal demonstrating how conversational AI and decision-tree assistants can automate recurring inquiries for **municipalities (Kommunen & Behörden)** and **IT/HR enterprise teams** while maintaining GDPR (DSGVO) compliance.

---

## Key Features & Roadmap

- [x] **Scalable Architecture:** Clean separation of concerns using `core/`, `features/`, and `shared/` directories.
- [x] **Reactive Bilingual UI (DE / EN):** Instant language switching powered by **Angular Signals** (`signal()` and `computed()`).
- [x] **B2B Impact Dashboard:** Responsive KPI cards highlighting automation metrics and support relief.
- [ ] **Sector Showcase & Routing:** Dedicated views for Public Sector and Enterprise IT/HR use cases.
- [ ] **Decision-Tree Chatbot Engine:** State management service with predefined JSON conversation flows and quick-reply options.
- [ ] **Floating Chat Widget:** Interactive UI component with message history and simulated assistant responses.

---

## Tech Stack & Concepts Applied

- **Framework:** Angular (Standalone Components, Modern Control Flow `@for`)
- **State & Reactivity:** Angular Signals (`signal()`, `computed()`) & Dependency Injection (`inject()`)
- **Language:** TypeScript (Strict Mode)
- **Styling:** SCSS (Responsive CSS Grid & Flexbox, BEM-inspired naming)
- **Workflow & Project Management:** GitHub Projects (Kanban Board), Issues with Acceptance Criteria, Feature Branches, Conventional Commits, and Pull Requests.

---

## Project Structure

```text
src/app/
├── core/                  # Singleton services & shared data models
│   ├── models/
│   └── services/
│       └── language.service.ts
├── features/              # Business domain modules
│   ├── chatbot/           # Decision-tree logic & chat widget (upcoming)
│   └── dashboard/         # KPI metrics & sector cards
│       └── kpi-cards/
└── shared/                # Reusable UI components
    └── components/
        └── navbar/

```
# 1. Running Locally
## Clone the repository: 
```
git clone [https://github.com/JacMattisen/mattisen-ai-hub.git](https://github.com/JacMattisen/mattisen-ai-hub.git)

cd mattisen-ai-hub
```

# 2. Install dependencies:
```
npm install
```

# 3. Start the development server:
 ```
ng serve
```
Open http://localhost:4200/ in your browser.

# Why I Built This Project
 As a Software Eng. / IT student based in Kiel, Germany, I started this project to deepen my hands-on skills in modern Angular and TypeScript while practicing agile team workflows (Kanban task breakdown, semantic commits, and code reviews via Pull Requests).

# Author
Jacqueline Mattisen



