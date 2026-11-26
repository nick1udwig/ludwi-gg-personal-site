import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { getPostsFromDirectory, parseMarkdown } from './markdown-parser.js'
import { generatePostList, postTemplate } from './templates.js'

test('posts published on the same day sort by their full UTC timestamp', t => {
  const directory = mkdtempSync(path.join(tmpdir(), 'publication-times-'))
  t.after(() => rmSync(directory, { recursive: true }))
  const earlier = '2024-02-08T01:40:59Z'
  const later = '2024-02-08T01:42:05Z'
  writeFileSync(path.join(directory, 'a.md'), `# ${earlier}\n\n## First\n\nBody.`)
  writeFileSync(path.join(directory, 'z.md'), `# ${later}\n\n## Second\n\nBody.`)

  const posts = getPostsFromDirectory(directory)
  assert.deepEqual(posts.map(post => post.publishedAt), [later, earlier])
  assert.ok(generatePostList(posts, '/tech').includes(`datetime="${later}"`))
  const { title, date, content, publishedAt } = posts[0]
  const html = postTemplate(title, date, content, 'tech', publishedAt)
  assert.ok(html.includes(`datetime="${later}">2024.02.08 01:42:05 UTC</time>`))
})

test('legacy posts keep their calendar date and day precision', () => {
  const post = parseMarkdown('# 201122\n\n## Ebooks\n\nBody.', 'ebooks')
  assert.equal(post.date.toISOString(), '2020-11-22T00:00:00.000Z')
  assert.equal(post.publishedAt, '2020-11-22')
  const html = postTemplate(post.title, post.date, post.content)
  assert.ok(html.includes('datetime="2020-11-22">2020.11.22</time>'))
})
