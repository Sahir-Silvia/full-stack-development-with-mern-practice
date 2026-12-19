// Lesson 101 Node.js Introduction: JavaScript outside the browser.
// Node gives JS access to the OS through built-in modules (node:os,
// node:path, node:fs, node:process) — no window/document here.
// Run: node hello-node.mjs
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'

console.log('Hello from Node.js', process.version)
console.log('Platform:', os.platform(), os.arch())
console.log('Working directory:', process.cwd())
console.log('This file:', path.basename(import.meta.filename))
console.log('Command-line args:', process.argv.slice(2))
