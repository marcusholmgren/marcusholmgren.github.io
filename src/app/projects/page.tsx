import { type Metadata } from 'next'
import Image from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import gitHubLogo from '@/images/logos/github-mark-white.svg'

type Project = {
  name: string
  description: string
  link: {
    href: string
    label: string
  }
  logo: string
}

const projects: Array<Project> = [
  {
    name: 'csv2md 📊',
    description:
      'Convert small CSV files into clean GitHub Flavored Markdown tables for wiki pages. A pure Rust core with a command-line tool, WebAssembly bindings and a Svelte 5 web app that runs entirely in the browser.',
    link: {
      href: 'https://github.com/marcusholmgren/csv2md',
      label: 'csv2md',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Prompt Template Filler',
    description:
      'A simple web application that allows users to fill in prompt templates with dynamic values. It provides a user-friendly interface for creating and managing prompt templates, making it easy to generate customized prompts for various applications.',
    link: {
      href: 'https://github.com/marcusholmgren/prompt-fill',
      label: 'prompt-fill',
    },
    logo: gitHubLogo,
  },
  {
    name: 'PII Redaction Tool 🛡️',
    description:
      '\n' +
      'A client-side Svelte 5 application that detects and redacts Personally Identifiable Information (PII) using a hybrid Regex and Web Worker-based NER (Named Entity Recognition) pipeline.',
    link: {
      href: 'https://github.com/marcusholmgren/content-cleaner-util',
      label: 'content-cleaner-util',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Vanilla AI Agent 🤖',
    description:
      'A vanilla Python AI agent: a tiny retail assistant that answers questions about sales and warranty — built with no AI agent framework at all.',
    link: {
      href: 'https://github.com/marcusholmgren/vanilla-ai-agent',
      label: 'vanilla-ai-agent',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Flashcard Quizzer 📝',
    description:
      'A powerful, terminal-based Flashcard Quizzer CLI designed for practicing and memorizing new concepts.',
    link: {
      href: 'https://github.com/marcusholmgren/flashcard-quizzer',
      label: 'flashcard-quizzer',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Stunning Octo Waffle 🧇',
    description:
      'OpenID Connect project with a SPA that posts authenticated requests to the REST API.',
    link: {
      href: 'https://github.com/marcusholmgren/stunning-octo-waffle',
      label: 'stunning-octo-waffle',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Taxi Demand Prediction',
    description:
      'Predicting taxi demand in New York City using machine learning.',
    link: {
      href: 'https://marcusholmgren.github.io/taxi_demand_prediction/',
      label: 'taxi_demand_prediction',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Tiny Sales',
    description:
      'This project is a simple little sales and inventory API system. It has inventory management for products. And order management for receiving and processing orders.',
    link: {
      href: 'https://github.com/marcusholmgren/tiny-sales',
      label: 'tiny-sales',
    },
    logo: gitHubLogo,
  },
  {
    name: 'ZenSudoku 🧘‍♂️',
    description:
      'Using constraint propagation and search to solve Sudoku puzzles.',
    link: {
      href: 'https://github.com/marcusholmgren/zen-sudoku',
      label: 'zen-sudoku',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Fast Celery 💨',
    description:
      'A simple booking system built as a FastAPI application that uses Celery for background task processing to manage bookings. It uses Redis as a message broker and a SQLite database for persistence.',
    link: {
      href: 'https://github.com/marcusholmgren/fast-celery',
      label: 'fast-celery',
    },
    logo: gitHubLogo,
  },
  {
    name: 'COMTRADE inspector 🧐',
    description:
      'Svelte application that uses a rust WASM library that parses Common Format for Transient Data Exchange (COMTRADE).',
    link: {
      href: 'https://github.com/marcusholmgren/comtrade-inspector',
      label: 'comtrade-inspector',
    },
    logo: gitHubLogo,
  },
  {
    name: 'N-Gram Text Generation',
    description:
      'A simple N-gram text generation model implemented in Python. It generates text based on the frequency of word sequences in a given corpus.',
    link: {
      href: 'https://github.com/marcusholmgren/predictive-prose',
      label: 'predictive-prose',
    },
    logo: gitHubLogo,
  },
  {
    name: 'API search engine 🔍',
    description:
      'A FastAPI application using Tortoise ORM with SQLite database that implements a weighted search algorithm over an inverted index.',
    link: {
      href: 'https://github.com/marcusholmgren/symmetrical-train',
      label: 'symmetrical-train',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Math Practice',
    description:
      'A simple math practice application for students to practice basic operations.',
    link: {
      href: 'https://github.com/marcusholmgren/math-practice',
      label: 'math-practice',
    },
    logo: gitHubLogo,
  },
  {
    name: "Mister Melty's",
    description: 'Ice cream shop from the course Redux in Motion',
    link: {
      href: 'https://github.com/marcusholmgren/mister-meltys',
      label: 'mister-meltys',
    },
    logo: gitHubLogo,
  },
  {
    name: 'Dykupp',
    description:
      'Practice reading dive charts for facility divers in training. This SPA was built in the spring of 2024 with Remix and Tailwind CSS and is hosted on GitHub Pages. ',
    link: {
      href: 'https://yaceroconsulting.github.io/dykupp/',
      label: 'dykupp',
    },
    logo: gitHubLogo,
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Things I’ve made trying to put my dent in the universe.',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Code flows lika a stream, Mastering front and back-end, Seasoned artisan."
      intro="Driven by a passion for learning and exploration, I've embarked on numerous side projects throughout my journey. These endeavors, ranging from programming challenges to personal applications, have served as invaluable learning experiences, allowing me to hone my skills and expand my knowledge base."
    >
      <p className="mt-0 mb-6 text-base text-zinc-600 dark:text-zinc-400">
        These side projects, while seemingly small in scale, represent
        significant steps in my journey of self-improvement and contribution to
        the world of technology. I am excited to continue learning,
        experimenting, and creating, always striving to make my mark on the
        universe.
      </p>
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image
                src={project.logo}
                alt=""
                className="h-8 w-8 rounded-full border-zinc-700/50 bg-black"
                unoptimized
              />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link href={project.link.href}>{project.name}</Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
