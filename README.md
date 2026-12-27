# TRACEFLOW

> **See the Logic. Follow the Flow. Master the Code.**

An interactive algorithm and data structure visualization platform that transforms code execution into step-by-step visual experiences.

## Features

- **Deterministic Execution Engine**: Generates real, step-by-step execution snapshots supporting forward/backward stepping, timeline scrubbing, play/pause, restart, and speed control (0.5x–3x).
- **Sorting Lab**: Bubble Sort (with early exit), Selection Sort, Insertion Sort, and Merge Sort with custom arrays, ascending/descending order, negative numbers, and live comparison charts.
- **Searching Lab**: Linear Search and Binary Search with left/right/mid pointers, eliminated ranges, and automatic sorted-input validation.
- **Recursion Explorer**: Synchronized vertical call stack, SVG recursive call tree, phase timeline (`CALL → BASE CASE → RETURN → COMPLETE`), and Java line highlighting for Factorial, Fibonacci, and Sum of Natural Numbers.
- **Data Structure Lab**: Real interactive operations for Arrays, Singly Linked Lists, Stacks, Linear & Circular Queues, and Binary Search Trees (Insert, Search, Inorder, Preorder, Postorder).
- **Java-First Code Panel**: Syntax-highlighted source code synced line-by-line with the active step, copy/expand controls, and plain-language explanations ("Why is this line executing?").
- **Complexity Analyzer & Side-by-Side Comparison**: Interactive Big-O growth curves powered by Recharts and real comparison/swap benchmarks across sorting algorithms.
- **Java Code Playground**: Editable study workspace with curated Java examples (does not execute arbitrary Java code on a server).
- **Learning Progress & Daily Challenges**: Real session history, progress rings, achievements, and curated daily coding challenges stored in LocalStorage.
- **Global Search & Dual Theme**: Instant `Ctrl/Cmd + K` search across all algorithms, data structures, Java examples, and Big-O topics, plus Midnight Dark and Daylight Light themes.

## Technology Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- Recharts
- React Router (HashRouter)
- Lucide React Icons

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## License

Apache-2.0
