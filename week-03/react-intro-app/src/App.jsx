import Header from './components/Header.jsx'
import JsxDemo from './components/JsxDemo.jsx'
import TopicCard from './components/TopicCard.jsx'

// FSD404 Week 3 — Batch 1 (Lessons 55-61):
// React overview, React vs Vanilla JS, project setup, project structure,
// Tailwind CSS in React, JSX basics.
// App is the root component: it composes the smaller components below it.
const batchTopics = [
  {
    number: 55,
    title: 'React overview',
    detail: 'What React is, why components, and how it compares with plain JavaScript.',
  },
  {
    number: 56,
    title: 'React vs Vanilla JS',
    detail: 'Imperative DOM updates vs declarative UI: describe the UI, React updates the DOM.',
  },
  {
    number: 57,
    title: 'Project setup (part 1)',
    detail: 'Scaffolded with Vite: npm create vite, then npm install to fetch React and the dev server.',
  },
  {
    number: 58,
    title: 'Project setup (part 2)',
    detail: 'npm run dev serves the app with hot reload; npm run build produces the production output.',
  },
  {
    number: 59,
    title: 'Project structure',
    detail: 'src/main.jsx renders App; src/App.jsx composes components from src/components/.',
  },
  {
    number: 60,
    title: 'Tailwind CSS in React',
    detail: 'Utility classes in className style the layout — no separate CSS file per component.',
  },
  {
    number: 61,
    title: 'JSX basics (part 1)',
    detail: 'Expressions in {}, conditional rendering, and list rendering with map() and keys.',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        title="Full Stack Development with MERN — React Intro"
        subtitle="DigiSkills Batch-05 · FSD404 · Week 3 · Batch 1 (Lessons 55–61)"
      />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <JsxDemo courseName="Full Stack Development with MERN" week={3} />

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Batch 1 topics
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {batchTopics.map((topic) => (
              <TopicCard
                key={topic.number}
                number={topic.number}
                title={topic.title}
                detail={topic.detail}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-6 py-4 text-center text-sm text-slate-500">
        React 19 + Vite + Tailwind CSS — built as FSD404 Week 3 Batch 1 practice.
      </footer>
    </div>
  )
}

export default App
