# AI Interview Preparation Assistant

A modern, responsive, **frontend-only** technical interview preparation web application built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Recharts**, **Framer Motion**, and **Lucide React**. All interview sessions, user preferences, and analytics persist directly in browser **LocalStorage**—no backend server, API keys, or external database required.

## Features

- **Dashboard**: Real-time metrics computed from LocalStorage (completed interviews, average score, questions practiced, learning streak), performance trend & activity charts, recent sessions, and recommended topics.
- **Start Interview & Workspace**: Configure sessions across 9 job roles, 3 difficulty levels, 6 interview categories, and 5/10/15 questions. Includes progress bar, step navigation, optional pauseable timer, answer editor, and end-session confirmation.
- **Transparent Rule-Based Evaluation**: Deterministic browser evaluation scoring answers across keyword relevance, expected concept coverage, completeness/length, and clarity/structure—without fake AI/LLM claims or random scores.
- **Results Page**: Overall score, attempted count, covered concepts, improvement areas, question-by-question breakdown, suggested improved answers, and learning tips.
- **Question Bank**: Searchable library across Python, Java, Frontend, Backend, SQL, DSA, Machine Learning, Data Science, AI Engineering, and HR, with bookmarking and one-click single-question practice.
- **My Performance & History**: Recharts score progression & category breakdown charts, strongest/weakest topics, searchable/sortable session history, and delete confirmation.
- **Profile & Settings**: Editable display name, target role, bio, timer/answer display preferences, clear history, and full LocalStorage reset.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploying Directly to Vercel

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Select **Vite** as the Framework Preset.
4. Keep **Build Command** as `npm run build` and **Output Directory** as `dist`.
5. Deploy—[vercel.json](vercel.json) handles SPA client-side routing for React Router automatically.
