# EduByAmjad — Interactive Simulation Studio

**Build Studio** — an interactive web application for building, exploring, and experimenting with economic models.

Part of the **EduByAmjad** ecosystem by **Dr. Syed Amjad Ali Shah** (Ph.D. Economics, Quaid-i-Azam University).

---

## What This Repository Is

An **interactive simulation studio** — a web application where students and teachers can manipulate economic models, change parameters in real time, and explore phase diagrams, comparative statics, and dynamic systems.

This repository contains the **application code** (TypeScript, Vite, Node.js). It is separate from the **Mathematica notebooks** repository, which holds the downloadable `.nb` files that accompany each video.

| Repository | Contents |
|---|---|
| **[EduByAmjad-code](https://github.com/EduByAmjad/EduByAmjad-code)** | Mathematica `.nb` notebooks, datasets, and `.txt` equivalents — the code behind each video |
| **EduByAmjad_Grok** (this repo) | The interactive web application — Build Studio |

## Intended Features

- **Parameter manipulation** — change a model's parameters and see the results update live
- **Phase diagrams and comparative statics** — visual exploration of economic systems
- **Step-by-step model building** — rebuild models from first principles
- **Lesson integration** — designed to be used alongside the corresponding EduByAmjad YouTube lessons

---

## Repository Structure

```
EduByAmjad_Grok/
├── src/ # Application source (TypeScript)
├── server/ # Server-side code
├── public/ # Static assets
├── migrations/ # Database migrations (auth)
├── scripts/ # Build and utility scripts
├── screenshots/ # Application screenshots
├── attachments/ # Supporting files
├── AGENTS.md # Development agent guidance
├── package.json # Node.js dependencies
├── vite.config.ts # Vite build configuration
├── tsconfig.json # TypeScript configuration
└── vercel.json # Deployment configuration
```

> **Note:** This is a web application repository. The Mathematica notebooks and datasets are in [EduByAmjad-code](https://github.com/EduByAmjad/EduByAmjad-code).

## Requirements

- **Node.js** (for building and running the application)
- **Wolfram Mathematica** or free **Wolfram Player** (for the companion notebooks in EduByAmjad-code)
- A modern web browser

## Getting Started

# Clone the repository
git clone https://github.com/EduByAmjad/EduByAmjad_Grok.git
cd EduByAmjad_Grok

# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build

## How to Use With the Videos

 1. Open a lesson on the EduByAmjad YouTube channel
 2. Open the corresponding simulation or notebook
 3. Change parameters and observe the model's response

    Keep the video and the simulation side by side

---

## Curriculum Alignment

Materials in this repository support:

- AP Microeconomics & Macroeconomics  
- IB Economics (HL/SL)  
- Cambridge International A-Level Economics (9708)  
- IGCSE Economics  
- University-level Microeconomics, Macroeconomics, Econometrics & Mathematical Economics

---

## About EduByAmjad

**EduByAmjad** is a global visual learning hub created by **Dr. Syed Amjad Ali Shah** (Ph.D. Economics, Quaid-i-Azam University).

It focuses on making complex quantitative concepts clear through:
- Animated graphs and phase diagrams
- Wolfram Mathematica simulations
- Clear, structured narration

**Official Links**
- YouTube → [EduByAmjadOfficial](https://www.youtube.com/@EduByAmjadOfficial)
- Website → [EduByAmjad Portal](https://sites.google.com/view/edubyamjad)
- Main Code Repository → [EduByAmjad-code](https://github.com/EduByAmjad/EduByAmjad-code)

---

## License

This project is released under the **MIT License**.

You are free to use, modify, and share the notebooks for educational purposes.  
Please retain credit to **EduByAmjad (Dr. Syed Amjad Ali Shah)** when using the materials in classrooms or LMS platforms.

---

## Acknowledgments

This Build Studio project was developed with assistance from **Grok** (built by xAI). The project was built with Grok's Build feature and exported directly to GitHub.

---

**Built for clear, visual, and rigorous economics education.**
