interface ProjectCopy {
  title?: string
  description: string
  longDescription: string
}

export const englishProjects: Partial<Record<string, ProjectCopy>> = {
  ragnar: {
    description: 'A personal RAG project for answering questions about documents and evaluating the answers.',
    longDescription: 'A personal project in generative AI engineering. Ragnar splits documents into passages, generates embeddings with Ollama, and indexes the passages in Chroma. When a question comes in, it retrieves passages using semantic or hybrid search and passes them to a language model to generate an answer. The app shows the retrieved passages and their locations in the document. It also lets you compare evaluation runs across retrieval strategies and review the answers against their sources.',
  },
  fintech: {
    description: 'An educational digital bank with simulated funds and internal Pix transfers.',
    longDescription: 'A personal learning project that simulates a digital bank with registration, accounts, statements, and internal Pix transfers. The Angular interface connects to a Java API built with Spring Boot. The project also explores security, fraud prevention, events, and persistence in PostgreSQL. All transactions use simulated funds.',
  },
  mathapp: {
    description: 'Calculators with input forms, validation, and results.',
    longDescription: 'A calculator app built with Next.js, React, and TypeScript. It explores reusable forms, input validation, and how to present results with a breakdown of the calculations. The employment and tax modules are under development and require domain-specific verification before they can serve as legal or tax references.',
  },
  jubarte: {
    description: 'Personal finance organization with accounts and categories.',
    longDescription: 'A personal finance app with a React interface and Supabase integration. It organizes accounts and categories, with search and filters to help you find categories.',
  },
  'crypt-it': {
    description: 'Local text encryption in the browser and terminal.',
    longDescription: 'A tool for encrypting and decrypting text with a password before storing it in note-taking services or files. The static web interface and TypeScript CLI share a module that uses the Web Crypto API with AES-256-GCM. Processing happens locally.',
  },
  'nexo-hefesto': {
    description: 'Project and bug tracking with a Java backend and React interface.',
    longDescription: 'An app for organizing projects and tracking bugs. It explores business rules in Java and Spring Boot, PostgreSQL persistence with Flyway migrations, and a React interface written in TypeScript.',
  },
  orc: {
    description: 'A local HTTP client for creating and organizing requests.',
    longDescription: 'ORC (Our Rest Client) is a local HTTP client for sending requests and inspecting responses. It lets you organize requests into collections, configure environments and variables, and import curl commands or Insomnia collections. Built with Java, Spring Boot, React, and TypeScript, it stores data locally in SQLite.',
  },
  greenmond: {
    description: 'An online RPG chronicle with a setting, characters, and stories.',
    longDescription: 'A web app for an RPG chronicle with information about the city, its locations, characters, and stories. Built with React and TypeScript, it modernizes an earlier app while preserving its content and visual identity.',
  },
  'cardapio-digital': {
    title: 'Digital Menu',
    description: 'A digital menu for small restaurants.',
    longDescription: 'MesaJá is a digital menu app for small restaurants built with React, TypeScript, Vite, and Tailwind CSS. The project is under development and proposes ordering through WhatsApp, payments via Pix, and loyalty features, with local browser storage.',
  },
  'block-rush': {
    description: 'A Canvas block puzzle with a game engine independent of the interface.',
    longDescription: 'A block-stacking game built with React and TypeScript and rendered on Canvas. The game engine is separate from the interface. The game has keyboard controls, scoring, audio, and local storage for preferences and high scores.',
  },
  'neon-district': {
    description: 'A Phaser action game with a campaign, combat, and progression.',
    longDescription: 'A beat ’em up built with Phaser and TypeScript. The campaign is organized into stages and arenas, with combat, combos, enemy waves, and progression. The game uses procedural art and stores high scores and preferences locally.',
  },
  'sereno-sudoku': {
    description: 'Sudoku with generated puzzles, unique solutions, and saved games.',
    longDescription: 'A Sudoku game built with React and TypeScript. The generator counts solutions to ensure every puzzle has a unique answer. The app includes difficulty selection, a timer, pause controls, local persistence, and light and dark themes.',
  },
  rtop: {
    description: 'A Linux resource monitor with a terminal interface.',
    longDescription: 'A Rust tool for monitoring system resources in the terminal. It displays CPU, memory, storage, network activity, and processes. It uses sysinfo to collect metrics and Ratatui with Crossterm to render panels and handle keyboard shortcuts.',
  },
}
