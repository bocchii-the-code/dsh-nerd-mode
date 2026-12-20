import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const read = (path) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8')

const LEVELS = ['beginner', 'standard', 'advanced']

// Every file that states the teaching-level policy must name every level.
const POLICY_FILES = [
  'skills/study/SKILL.md',
  'skills/study-plus/SKILL.md',
  'assets/section.md',
  'GLOSSARY.md',
]

// The two copies of the calibration rules, restated for plain Nerd Mode.
const POLICY_COPIES = ['skills/study-plus/SKILL.md', 'assets/section.md']

// One anchor per mapping row. Both copies must keep every row.
const MAPPING = [
  ['beginner', /most prerequisites are unknown/i, /learn the topic from zero/i],
  ['standard', /some prerequisites are known/i, /principles or pass an exam/i],
  ['advanced', /most prerequisites are known/i, /review, reference, or use in a project/i],
]

// One anchor per calibration rule. A rule deleted from one copy fails here.
const RULES = [
  ['the adjacent-level escape', /adjacent level/i],
  ['the decline path', /declines or gives no usable answer/i],
  ['the standard fallback', /Teaching level: standard/i],
  ['the missing-line default', /missing `?Teaching level`? line means `?standard`?/i],
  ['the existing-topic rule', /already has a `?graph\.md`?/i],
  ['the verbatim handoff', /verbatim/i],
]

test('every file that states the policy names all three levels', () => {
  for (const path of POLICY_FILES) {
    const text = read(path)
    for (const level of LEVELS) {
      assert.match(text, new RegExp(`\\b${level}\\b`), `${path} lost the ${level} level`)
    }
  }
})

test('both copies keep every row of the level table', () => {
  for (const path of POLICY_COPIES) {
    const text = read(path)
    for (const [level, ...patterns] of MAPPING) {
      for (const pattern of patterns) {
        assert.match(text, pattern, `${path} lost the ${level} row (${pattern})`)
      }
    }
  }
})

test('both copies keep every calibration rule', () => {
  for (const path of POLICY_COPIES) {
    const text = read(path)
    for (const [rule, pattern] of RULES) {
      assert.match(text, pattern, `${path} lost ${rule} (${pattern})`)
    }
  }
})

test('the opening question comes before the path choice', () => {
  const section = read('assets/section.md')
  assert.match(section, /opening question/i)
  assert.match(section, /bare topic/i)
  assert.match(read('skills/study/SKILL.md'), /bare topic/i)
  assert.match(read('skills/study-plus/SKILL.md'), /opening question/i)
})

// The opening question is a fixed set of single choices, listed in one copy of
// the prompt. A label lost from that copy fails here.
const OPENING_CHOICES = [
  /single-choice/i,
  /pass an exam/i,
  /understand the principles/i,
  /use it in a project or at work/i,
  /get a rough overview/i,
  /never studied it/i,
  /read introductory material/i,
  /took a course or systematic training/i,
  /used it at work/i,
  /one complete answer in this conversation/i,
  /no Course record/i,
  /current Course/i,
  /each existing Course/i,
  /one concept per session/i,
  /start a new Course/i,
  /numbered text list/i,
]

test('the opening question keeps every fixed choice', () => {
  const section = read('assets/section.md')
  for (const choice of OPENING_CHOICES) {
    assert.match(section, choice, `assets/section.md lost ${choice}`)
  }
  assert.match(read('skills/study-plus/SKILL.md'), /start a new Course/i)
  assert.match(read('skills/study/SKILL.md'), /brief from an upper layer is final/i)
})

// Each goal and background option carries a fixed depth description. A lost
// description lets the model invent a claim the level table does not support.
const OPENING_DESCRIPTIONS = [
  /偏全：按考点讲全，不逐句铺开/,
  /偏推导：讲清概念之间的关系/,
  /偏快：一段讲完，例子从简/,
  /偏慢：分步讲，术语逐个解释/,
  /偏慢：术语首次出现就解释/,
  /标准：基础名词不再逐个解释/,
  /偏快：重复内容略过/,
  /偏快：跳过直觉，从定义起讲/,
  /Path options carry no description/,
]

test('the opening question keeps every depth description', () => {
  const section = read('assets/section.md')
  for (const description of OPENING_DESCRIPTIONS) {
    assert.match(section, description, `assets/section.md lost ${description}`)
  }
})


test('the graph approval keeps the table out of the question text', () => {
  const skill = read('skills/study-plus/SKILL.md')
  assert.match(skill, /full graph and chapter layout in the reply before the approval question/i)
  assert.match(skill, /Do not put the table in the question text/i)
})

// Four lecture rules: a concrete opening, an adjacent figure, a chapter map, and no decorative text.
const LECTURE_RULES = [
  /Start from the smallest case that shows the mechanism/,
  /Put the figure next to the paragraph it explains/,
  /When no honest figure exists/,
  /open each chapter with one figure/,
  /Delete asides, announcements, restatements, and footnotes/,
  /Skip the intuition and the concrete opening/,
]

test('the lecture standard keeps the visual and concrete rules', () => {
  const skill = read('skills/study/SKILL.md')
  for (const pattern of LECTURE_RULES) {
    assert.match(skill, pattern, `skills/study/SKILL.md lost ${pattern}`)
  }
})

// The lecture format grammar, one anchor per rule sentence. A rule deleted
// from the skill fails here. The example's own shape is checked separately.
const FORMAT_RULES = [
  ['the paragraph floor', /Keep a teaching paragraph to four sentences and ninety prose words or fewer/],
  ['the one-sentence exception', /A one-sentence paragraph is allowed only for a transition, a definition, a step label, or a caveat line/],
  ['the merged opener', /the Chapter opener and the section opener are one block/],
  ['the step-order drop', /It drops the step-order list when the Chapter part already gave the order/],
  ['the list shape', /A list carries one grammatical shape/],
  ['the inline math word count', /Count an inline math span as one word/],
  ['the apparatus order', /the four-part opener, the locating figure, numbered steps, the summary, the key-terms table, and the practice block/],
  ['the apparatus and structure split', /The order fixes the apparatus, not the number of teaching sections/],
  ['the opener parts', /a line stating what the reader can do, a short paragraph on why the concept exists, a line naming the parts that carry it/],
  ['the prerequisite line', /a line naming the prerequisite by concept number without restating it/],
  ['the skipped-prerequisite recap', /A skipped prerequisite still gets its one-line recap before the opener/],
  ['the locating figure', /Put the locating figure directly after the opener/],
  ['the numbered steps', /one numbered heading per step, named after the claim it settles/],
  ['the heading depth', /A saved lecture starts at H1, so its steps are H2/],
  ['the exhibit numbers', /Number every figure and table in reading order/],
  ['the exhibit reference', /refer to it by that number in the prose/],
  ['the summary list', /summary list, one claim per line/],
  ['the single blockquote', /A lecture carries one blockquote, not one per step/],
  ['the italic provenance line', /one italic line directly under the block it qualifies/],
  ['the footnote ban', /Never use a footnote/],
  ['the key-terms table', /Put a key-terms table after the summary/],
  ['the key-term row', /one line that defines it in this lecture/],
  ['the practice block', /horizontal rule and an H2/],
  ['the practice labels', /begins with Recall, Apply, or Derive/],
  ['the table width', /Keep a table to five columns or fewer/],
  ['the numeric alignment', /Right-align a numeric column/],
  ['the table lead-in', /lead every table with one sentence that states what it shows/],
  ['the cell contents', /no display math and no line break inside a cell/],
  ['the bold run-in', /bold run-in at the start of its paragraph/],
  ['the bold-line ban', /Never set a whole bold line as a heading/],
  ['the raw syntax ban', /Never write raw HTML, callout syntax, or Mermaid/],
  ['the lecture-link ban', /never link to another lecture file/],
  ['the motivation rule', /Open with the failure the idea prevents/],
  ['the disclosure rule', /Generalize by difference/],
  ['the structure rule', /Pair each abstract definition with a concrete instance/],
  ['the precision rule', /Never open a sentence with a symbol/],
  ['the counterfactual rule', /Name the wrong answer the reader is likely to hold/],
  ['the prose rule', /Keep the subject and the verb close/],
  ['the where-line placement', /one line directly below the first display formula that uses it/],
]

test('the lecture format keeps every rule', () => {
  const skill = read('skills/study/SKILL.md')
  for (const [rule, pattern] of FORMAT_RULES) {
    assert.match(skill, pattern, `skills/study/SKILL.md lost ${rule} (${pattern})`)
  }
})

// The example lecture is the executable form of the format. These checks fail
// when it drifts from a rule the skill states.
const EXAMPLE_LECTURE = 'docs/examples/lecture-12-next-token-rewrite.md'
const EXAMPLE_DIR = fileURLToPath(new URL('../docs/examples/', import.meta.url))

const HTML_TAG = /<\/?(?:div|span|br|p|img|a|b|i|em|strong|table|thead|tbody|tr|td|th|ul|ol|li|h[1-6]|details|summary|sup|sub|code|pre|blockquote|svg|figure|math|hr)\b[^>]*>/i

// A block is a run of lines between blank lines. A fenced block stays one
// block, so a paragraph is measured whole.
function blocksOf(text) {
  const blocks = []
  let current = []
  let fenced = false
  for (const line of text.split(/\r?\n/)) {
    if (/^```/.test(line)) {
      fenced = !fenced
      current.push(line)
      continue
    }
    if (fenced) {
      current.push(line)
      continue
    }
    if (line.trim() === '') {
      if (current.length) blocks.push(current)
      current = []
      continue
    }
    current.push(line)
  }
  if (current.length) blocks.push(current)
  return blocks
}

// A block that opens with one of these markers is not a prose paragraph.
const NOT_PROSE = /^(#{1,6}\s|\||>|```|---|\$\$|!\[|[-*]\s|\d+\.\s)/

// Bold markers are removed before counting, so a run-in label counts as one
// sentence and no paragraph hides a sentence behind bold. Inline math counts
// as one word, so a worked calculation does not spend the word budget.
function plainOf(text) {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\$[^$]*\$/g, ' math ')
}

function sentencesIn(text) {
  return plainOf(text).split(/(?<=[.!?])\s+/).map((part) => part.trim()).filter(Boolean)
}

function wordsIn(text) {
  return plainOf(text).split(/\s+/).filter(Boolean).length
}

// A run is consecutive lines that pass one test. A table or a blockquote is one
// run even when a missing blank line glues it to the line above.
function runsOf(lines, test) {
  const runs = []
  let current = []
  for (const line of lines) {
    if (test(line)) {
      current.push(line)
      continue
    }
    if (current.length) runs.push(current)
    current = []
  }
  if (current.length) runs.push(current)
  return runs
}

test('the example lecture follows the format', () => {
  const text = read(EXAMPLE_LECTURE)
  const lines = text.replace(/\r\n/g, '\n').split('\n')

  assert.doesNotMatch(text, /\[\^[^\]]+\]/, 'the example lecture uses a footnote')
  assert.equal(runsOf(lines, (line) => /^>/.test(line)).length, 1, 'the example lecture carries more than one blockquote')
  assert.doesNotMatch(text, HTML_TAG, 'the example lecture uses raw HTML')

  for (const [, target] of text.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) {
    assert.ok(existsSync(resolve(EXAMPLE_DIR, target)), `the example lecture points at a missing ${target}`)
  }

  for (const run of runsOf(lines, (line) => /^\|/.test(line))) {
    const columns = (run[0].match(/\|/g) ?? []).length - 1
    assert.ok(columns <= 5, `the example lecture has a table with ${columns} columns`)
  }

  for (const block of blocksOf(text).filter((item) => !NOT_PROSE.test(item[0]))) {
    const joined = block.join(' ').trim()
    const sentences = sentencesIn(joined).length
    const words = wordsIn(joined)
    assert.ok(sentences <= 4, `the example lecture has a paragraph of ${sentences} sentences: ${block[0].slice(0, 60)}`)
    assert.ok(words <= 90, `the example lecture has a paragraph of ${words} words: ${block[0].slice(0, 60)}`)
  }

  for (const line of lines) {
    assert.doesNotMatch(line, /^\*\*[^*]+\*\*$/, `the example lecture sets a bold line as a heading: ${line}`)
  }
})

test('a new Course asks for its name and handles a name collision', () => {
  const skill = read('skills/study-plus/SKILL.md')
  assert.match(skill, /asks for its name once/i)
  assert.match(skill, /matches an existing Course/i)
  assert.match(skill, /continue that Course or use another name/i)
})

test('the path answer chooses the mode before either skill loads', () => {
  const section = read('assets/section.md')
  assert.match(section, /The path answer chooses the mode before either skill loads/)
  assert.match(section, /loads `study` alone: it writes the lecture in chat/)
  const study = read('skills/study/SKILL.md')
  assert.match(study, /## The quick path/)
  assert.match(study, /## The lecture role/)
  assert.match(study, /Dispatch no figure agent and no proofread agent/)
  assert.match(study, /Dispatch one writing check over the finished text/)
})

// The writing standard, the header, and the three roles live in one file, so no copy can drift.
test('the writing rules live in one file', () => {
  const study = read('skills/study/SKILL.md')
  for (const section of ['## The preparation header', '## The lecture role', '## The figure role', '## The proofread role']) {
    assert.match(study, new RegExp(section), `the study skill lost ${section}`)
  }
  assert.match(study, /### Frontmatter/, 'the role file and the contract are one file')
  assert.match(study, /### Destinations/, 'the role file and the contract are one file')
  assert.equal(existsSync(new URL('../skills/study/references/agents', import.meta.url)), false, 'the role folder is gone')
  assert.equal(existsSync(new URL('../skills/study/references/checklist.md', import.meta.url)), true, 'the checklist exists')
  assert.doesNotMatch(read('skills/study-plus/SKILL.md'), /Preparation role\.\*\*/)
  assert.match(read('skills/study-plus/SKILL.md'), /## The preparation header/)
})

test('the header and the contract have one copy', () => {
  const files = []
  const walk = (dir) => {
    for (const entry of readdirSync(new URL(`../${dir}/`, import.meta.url), { withFileTypes: true })) {
      if (entry.isDirectory()) walk(`${dir}/${entry.name}`)
      else if (entry.name.endsWith('.md')) files.push(`${dir}/${entry.name}`)
    }
  }
  walk('skills')
  assert.deepEqual(files.filter((path) => read(path).includes('**Preparation role.**')), ['skills/study/SKILL.md'])
  assert.deepEqual(files.filter((path) => path.endsWith('/lecture.md')), [])
  assert.deepEqual(files.filter((path) => path.endsWith('/dispatch-header.md')), [])
})

// The checklist turns the six dimensions into questions a checker can answer,
// plus a seventh section, Depth, that judges one paragraph.
const CHECKLIST_SECTIONS = ['Motivation', 'Disclosure', 'Structure', 'Precision', 'Counterfactual', 'Prose', 'Depth']

test('the checklist keeps seven sections with questions under each', () => {
  const checklist = read('skills/study/references/checklist.md')
  const headings = [...checklist.matchAll(/^## (.+)$/gm)].map((match) => match[1])
  assert.deepEqual(headings, CHECKLIST_SECTIONS, 'the checklist keeps its seven sections in order')
  for (const section of checklist.split(/^## /m).slice(1)) {
    const lines = section.split(/\r?\n/).filter((line) => line.startsWith('- [ ]'))
    assert.ok(lines.length >= 3, `${section.split(/\r?\n/)[0]} carries at least three questions`)
    for (const line of lines) assert.match(line, /\?$/, `every checklist line asks a question: ${line}`)
  }
})

// The paragraph catalog is the only place the six types are named, so a role
// that stops pointing at it would leave the writer without them.
test('the paragraph catalog exists and the lecture role points at it', () => {
  const catalog = read('skills/study/references/paragraph-types.md')
  const headings = [...catalog.matchAll(/^## (.+)$/gm)].map((match) => match[1])
  assert.deepEqual(headings, [
    'Why it exists',
    'How it works',
    'One worked instance',
    'The wrong answer it kills',
    'Where it stops',
    'How it hands off',
    'What to do with a paragraph that fits no type',
  ])
  for (const section of catalog.split(/^## /m).slice(1, 7)) {
    assert.match(section, /^Use it /m, `${section.split('\n')[0]} says when to use it`)
    assert.match(section, /^It supplies /m, `${section.split('\n')[0]} says what it supplies`)
  }
  assert.match(read('skills/study/SKILL.md'), /references\/paragraph-types\.md/)
})

test('the path item lists only Courses that exist', () => {
  for (const path of ['assets/section.md', 'skills/study-plus/SKILL.md']) {
    assert.match(read(path), /only for a Course that exists under `study\/`/i, `${path} lost the existing-Course rule`)
  }
})

test('the graph format line names the three levels in order', () => {
  assert.match(read('skills/study-plus/SKILL.md'), /^Teaching level: beginner \| standard \| advanced$/m)
})

// A multiple-choice slot is one question card. A rule deleted from the skill
// fails here.
const QUESTION_CARD = [
  /One call asks one question/,
  /one question-tool call with four options/,
  /no description/,
  /shuffle the four positions/,
  /numbered text list/,
  /names or repeats one option/,
  /closes the question card/,
]

test('a multiple-choice question is one question card', () => {
  const skill = read('skills/study-plus/SKILL.md')
  for (const pattern of QUESTION_CARD) {
    assert.match(skill, pattern, `skills/study-plus/SKILL.md lost ${pattern}`)
  }
  assert.match(skill, /`short-answer`, ask the question in the conversation/)
})

// The host tool is `ask_user_question`. A literal `question` reads as a tool
// that does not exist, which lets the model fall back to a text list.
test('the question card names no tool the host does not have', () => {
  assert.doesNotMatch(read('skills/study-plus/SKILL.md'), /`question`/)
})

// The skill catalog shows only the description. A stale copy stays visible
// only when the version travels with the text.
const VERSIONED_SKILLS = ['study', 'study-plus']

test('the study skills carry the package version', () => {
  const version = JSON.parse(read('package.json')).version
  for (const name of VERSIONED_SKILLS) {
    const frontmatter = read(`skills/${name}/SKILL.md`).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
    const raw = frontmatter.match(/^description:\s*(.*)$/m)?.[1]?.trim() ?? ''
    const description = raw.startsWith('"') && raw.endsWith('"') ? raw.slice(1, -1) : raw
    assert.ok(description.startsWith(`[v${version}] `), `skills/${name}/SKILL.md lost [v${version}]`)
  }
})

test('every README image is a real SVG with a title and a viewBox', () => {
  for (const path of ['README.md', 'README.zh.md']) {
    const text = read(path)
    const sources = [...text.matchAll(/src="(assets\/[^"]+\.svg)"/g)].map((match) => match[1])
    assert.ok(sources.length >= 3, `${path} references ${sources.length} images`)
    for (const source of new Set(sources)) {
      const file = fileURLToPath(new URL(`../${source}`, import.meta.url))
      assert.ok(existsSync(file), `${path} points at a missing ${source}`)
      const svg = readFileSync(file, 'utf8')
      assert.match(svg, /<svg[^>]*viewBox="[^"]+"/, `${source} has no viewBox`)
      assert.match(svg, /<title[^>]*>\s*\S/, `${source} has no title`)
    }
  }
})

// The PNG signature, so a renamed or truncated file fails here, not on GitHub.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

test('every README screenshot is a real PNG', () => {
  for (const path of ['README.md', 'README.zh.md']) {
    const text = read(path)
    const sources = [...text.matchAll(/src="(assets\/[^"]+\.png)"/g)].map((match) => match[1])
    assert.ok(sources.length >= 3, `${path} references ${sources.length} screenshots`)
    for (const source of new Set(sources)) {
      const file = fileURLToPath(new URL(`../${source}`, import.meta.url))
      assert.ok(existsSync(file), `${path} points at a missing ${source}`)
      const head = readFileSync(file).subarray(0, PNG_SIGNATURE.length)
      assert.deepEqual(head, PNG_SIGNATURE, `${source} is not a PNG`)
    }
  }
})
