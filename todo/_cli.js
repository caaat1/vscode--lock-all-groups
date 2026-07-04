'use strict'
// Minimal CLI over list.md. Automates only the safe, append-only moves:
//   node todo/_cli.js                -> print Now + Next
//   node todo/_cli.js add <text...>  -> prepend a raw line to ## Inbox
//   node todo/_cli.js done <sub...>  -> move first matching Now/Next item to ## Done
//   node todo/_cli.js init           -> add the todo npm scripts to package.json
// Curation (draining Inbox, re-bucketing, ordering) stays a manual, human step.
const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, 'list.md')
const HEADING = /^## (.+)$/

function today() {
  return new Date().toISOString().slice(0, 10)
}

function read() {
  return fs.readFileSync(FILE, 'utf8').split(/\r?\n/)
}

function write(lines) {
  fs.writeFileSync(FILE, lines.join('\n'))
}

// Index of the `## <name>` heading line, or -1.
function headingIndex(lines, name) {
  return lines.findIndex((l) => {
    const m = l.match(HEADING)
    return m && m[1].trim().toLowerCase() === name.toLowerCase()
  })
}

// Insert `entry` as the first body line under `## <name>`.
function prependToSection(lines, name, entry) {
  const at = headingIndex(lines, name)
  if (at === -1) throw new Error(`Section "## ${name}" not found in list.md`)
  let i = at + 1
  if (lines[i] === '') i++ // keep the blank line right after the heading
  lines.splice(i, 0, entry)
}

function add(text) {
  if (!text) throw new Error('Nothing to add. Usage: todo-add -- "the idea"')
  const lines = read()
  prependToSection(lines, 'Inbox', `- ${text}`)
  write(lines)
  console.log(`Captured to Inbox: ${text}`)
}

function done(sub) {
  if (!sub)
    throw new Error('Need a match. Usage: todo-done -- "part of the item"')
  const lines = read()
  const needle = sub.toLowerCase()

  let section = null
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(HEADING)
    if (h) {
      section = h[1].trim()
      continue
    }
    const isTopItem = /^- /.test(lines[i]) // top-level item, not an indented child
    if (
      (section === 'Now' || section === 'Next') &&
      isTopItem &&
      lines[i].toLowerCase().includes(needle)
    ) {
      // Take this item plus any indented continuation lines beneath it.
      let end = i + 1
      while (end < lines.length && /^\s+\S/.test(lines[end])) end++
      const block = lines.splice(i, end - i)
      const label = block[0].replace(/^- (\[[ xX]\] )?/, '')
      prependToSection(lines, 'Done', `- ${today()} ${label}`)
      write(lines)
      console.log(`Done (${today()}): ${label}`)
      return
    }
  }
  throw new Error(`No Now/Next item matching "${sub}"`)
}

function list() {
  const lines = read()
  let section = null
  for (const l of lines) {
    const h = l.match(HEADING)
    if (h) section = h[1].trim()
    if (section === 'Now' || section === 'Next') console.log(l)
  }
}

// Guess a JSON file's indentation from its first indented line, so a rewrite
// keeps whatever the project already uses (spaces of any width, or tabs).
function detectIndent(raw) {
  const m = raw.match(/\n([ \t]+)"/)
  if (!m) return 2
  return m[1].includes('\t') ? '\t' : m[1].length
}

// Install the todo / todo-add / todo-done npm scripts into the sibling
// package.json, so the folder's commands are reachable via `npm run` too.
// Rewrites only the scripts it owns, preserving existing formatting; idempotent.
function init() {
  const pkgDir = path.join(__dirname, '..')
  const pkgPath = path.join(pkgDir, 'package.json')
  if (!fs.existsSync(pkgPath)) throw new Error(`No package.json in ${pkgDir}`)

  const raw = fs.readFileSync(pkgPath, 'utf8')
  const pkg = JSON.parse(raw)
  // Reference this script relative to package.json, with forward slashes, so
  // it survives the folder being renamed or npm running from a subdirectory.
  const rel = path.relative(pkgDir, __filename).split(path.sep).join('/')
  const want = {
    todo: `node ${rel}`,
    'todo-add': `node ${rel} add`,
    'todo-done': `node ${rel} done`,
  }

  pkg.scripts = pkg.scripts || {}
  const changed = Object.keys(want).filter((k) => pkg.scripts[k] !== want[k])
  if (changed.length === 0) {
    console.log('package.json already has the todo scripts')
    return
  }
  for (const k of changed) pkg.scripts[k] = want[k]

  const trailer = raw.endsWith('\n') ? '\n' : ''
  const out = JSON.stringify(pkg, null, detectIndent(raw)) + trailer
  fs.writeFileSync(pkgPath, out)
  console.log(`Added to package.json: ${changed.join(', ')}`)
}

function main() {
  const [cmd, ...rest] = process.argv.slice(2)
  const arg = rest.join(' ').trim()
  try {
    if (cmd === 'add') add(arg)
    else if (cmd === 'done') done(arg)
    else if (cmd === 'init') init()
    else if (!cmd || cmd === 'list') list()
    else
      throw new Error(`Unknown command "${cmd}". Use: add | done | list | init`)
  } catch (e) {
    console.error(e.message)
    process.exit(1)
  }
}

main()
