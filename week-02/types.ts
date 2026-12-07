// TypeScript Practice — FSD404 Week 2, Lessons 49–54
// Basic types, interfaces, typed functions, arrays/objects,
// union types, literal types, type aliases and generics.

// --- Lesson 50: Setup & Basic Types ---
const courseName: string = 'Full Stack Development with MERN';
const batchNumber: number = 5;
const isActive: boolean = true;
let maybeScore: number | null = null; // union type (Lesson 53)

console.log(courseName, batchNumber, isActive, maybeScore);

// --- Lesson 52: Objects, Arrays & Interfaces ---
interface Lesson {
  id: number;
  title: string;
  durationMinutes: number;
  completed?: boolean; // optional property
}

interface Course {
  code: string;
  title: string;
  trainer: string;
  lessons: Lesson[];
  totalWeeks: number;
}

const fsd404: Course = {
  code: 'FSD404',
  title: 'Full Stack Development with MERN',
  trainer: 'Hafiz Muhammad Waleed',
  lessons: [
    { id: 30, title: 'JS Introduction', durationMinutes: 8, completed: true },
    { id: 48, title: 'Mini Project', durationMinutes: 12, completed: true },
    { id: 49, title: 'TypeScript Introduction', durationMinutes: 9 },
  ],
  totalWeeks: 12,
};

// Arrays of objects + array methods (Lesson 43 revisited, typed).
const completedLessons: Lesson[] = fsd404.lessons.filter(
  (lesson) => lesson.completed === true
);
const lessonTitles: string[] = fsd404.lessons.map(
  (lesson) => `${lesson.id} - ${lesson.title}`
);

console.log('Completed:', completedLessons.length, 'titles:', lessonTitles);

// --- Lesson 51: Functions & Type Annotations ---
function totalDuration(lessons: Lesson[]): number {
  return lessons.reduce((sum, lesson) => sum + lesson.durationMinutes, 0);
}

function greetStudent(name: string, courseCode: string = 'FSD404'): string {
  return `Welcome, ${name}, to ${courseCode}!`;
}

// Arrow function with typed parameters and return type.
const averageDuration = (lessons: Lesson[]): number =>
  lessons.length === 0 ? 0 : totalDuration(lessons) / lessons.length;

console.log('Total minutes:', totalDuration(fsd404.lessons));
console.log(greetStudent('Emmanueil'));
console.log('Average minutes:', averageDuration(fsd404.lessons));

// --- Lesson 53: Advanced Types (union, literal, alias) ---
type TaskStatus = 'todo' | 'in-progress' | 'done'; // literal union type
type TaskId = string | number; // union type alias

interface Task {
  id: TaskId;
  text: string;
  status: TaskStatus;
}

// Generic function (Lesson 53): works for any array element type.
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

// Generic interface: a reusable paged result.
interface PagedResult<T> {
  page: number;
  perPage: number;
  items: T[];
}

const firstLesson: Lesson | undefined = firstItem(fsd404.lessons);
const taskPage: PagedResult<Task> = {
  page: 1,
  perPage: 10,
  items: [{ id: 1, text: 'Finish Week 2 practice', status: 'done' }],
};

console.log('First lesson:', firstLesson?.title);
console.log('Task page:', taskPage.page, taskPage.items[0].status);

// --- Lesson 54: Best Practices ---
// Prefer interfaces for object shapes, explicit return types on functions,
// `unknown` over `any`, and narrow unions before use.
function describeTask(task: Task): string {
  // Narrowing the union: status can only be one of three literals.
  switch (task.status) {
    case 'done':
      return `Done: ${task.text}`;
    case 'in-progress':
      return `Working on: ${task.text}`;
    default:
      return `To do: ${task.text}`;
  }
}

console.log(describeTask(taskPage.items[0]));
