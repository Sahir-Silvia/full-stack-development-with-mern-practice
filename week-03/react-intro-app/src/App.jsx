import Header from './components/Header.jsx'
import JsxDemo from './components/JsxDemo.jsx'
import TopicCard from './components/TopicCard.jsx'
import JsxAdvanced from './components/JsxAdvanced.jsx'
import Counter from './components/Counter.jsx'
import StudentProfile from './components/StudentProfile.jsx'
import LiftedState from './components/LiftedState.jsx'
import EventsDemo from './components/EventsDemo.jsx'
import SignupForm from './components/SignupForm.jsx'
import UiStatesDemo from './components/UiStatesDemo.jsx'
import EffectDemo from './components/EffectDemo.jsx'
import ApiDemo from './components/ApiDemo.jsx'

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

// Batch 2 (Lessons 62-68): JSX part 2, Components, Props (2 parts),
// State basics, State with objects.
const batch2Topics = [
  { number: 62, title: 'JSX Syntax Part 2', detail: 'Fragments, inline style objects, className, self-closing tags, JSX comments.' },
  { number: 63, title: 'Components Basics', detail: 'Split UI into small reusable function components; App composes them.' },
  { number: 64, title: 'Props Part 1', detail: 'Pass data parent -> child through props; props are read-only in the child.' },
  { number: 65, title: 'Props Part 2', detail: 'Default prop values and different prop types (string, number) — see Counter label/step.' },
  { number: 66, title: 'State Basics', detail: 'useState gives a component memory; updating state re-renders the UI.' },
  { number: 67, title: 'State with Objects', detail: 'One state object, updated immutably with spread: { ...prev, field: newValue }.' },
  { number: 68, title: 'State Lifting', detail: 'Shared state moves up to the common parent; children receive value + handlers as props.' },
]

// Batch 3 (Lessons 69-75): Events, Forms (2 parts), UI states,
// useEffect basics, useEffect use cases, API integration.
const batch3Topics = [
  { number: 69, title: 'Events in React', detail: 'onClick / onChange / onKeyDown handlers receive the event object; pass a function, do not call it.' },
  { number: 70, title: 'Forms Part 1', detail: 'Controlled inputs: value from state, onChange updates state, React owns the truth.' },
  { number: 71, title: 'Forms Part 2', detail: 'Submit with preventDefault, validation, and inline error messages.' },
  { number: 72, title: 'Handling UI States in React', detail: 'Loading, empty, error, and success are separate states — render each one deliberately.' },
  { number: 73, title: 'useEffect Basics', detail: 'Side effects run after render; dependency array controls re-runs; cleanup runs on unmount.' },
  { number: 74, title: 'useEffect Use Cases', detail: 'Timers, document title, localStorage sync, and data fetching with stale-result protection.' },
  { number: 75, title: 'API Integration in React', detail: 'fetch with async/await, response.ok check, loading/error/data states, stale-result cleanup.' },
]

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        title="Full Stack Development with MERN — React Intro"
        subtitle="DigiSkills Batch-05 · FSD404 · Week 3 · Batches 1–3 (Lessons 55–75)"
      />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <JsxDemo courseName="Full Stack Development with MERN" week={3} />


        <JsxAdvanced />


        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Batch 3 interactive practice (Lessons 69–75)
          </h2>
          <div className="space-y-4">
            <EventsDemo />
            <SignupForm />
            <UiStatesDemo />
            <EffectDemo />
            <ApiDemo />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Batch 3 topics
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {batch3Topics.map((topic) => (
              <TopicCard
                key={topic.number}
                number={topic.number}
                title={topic.title}
                detail={topic.detail}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Batch 2 interactive practice (Lessons 62–68)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Counter label="Lesson counter (step 1)" step={1} />
            <Counter label="Practice counter (step 5, same component, different props)" step={5} />
          </div>
          <div className="mt-4">
            <LiftedState />
          </div>
          <div className="mt-4">
            <StudentProfile courseName="Full Stack Development with MERN" batch="DSTP3.0-Batch-05" />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Batch 2 topics
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {batch2Topics.map((topic) => (
              <TopicCard
                key={topic.number}
                number={topic.number}
                title={topic.title}
                detail={topic.detail}
              />
            ))}
          </div>
        </section>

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
        React 19 + Vite + Tailwind CSS — built as FSD404 Week 3 Batches 1–3 practice.
      </footer>
    </div>
  )
}

export default App
