import fs from 'fs'
import path from 'path'
import { marked } from 'marked'

const fileCache = new Map()
const dateHeader = /^#\s+(\d{6}|\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)$/

/**
 * Parse markdown with a date or UTC timestamp in the H1 and a title in the H2.
 *
 * Expected format:
 * # 201122
 *
 * ## My Post Title
 *
 * Content here...
 */
export function parseMarkdownFile(filePath) {
  const stat = fs.statSync(filePath)
  const cached = fileCache.get(filePath)

  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.post
  }

  const content = fs.readFileSync(filePath, 'utf-8')
  const post = parseMarkdown(content, path.basename(filePath, '.md'))

  fileCache.set(filePath, {
    mtimeMs: stat.mtimeMs,
    size: stat.size,
    post
  })

  return post
}

export function parseMarkdown(content, slug) {
  const lines = content.split('\n')

  let dateStr = null
  let title = null
  let contentStartIndex = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    const dateMatch = !dateStr && line.match(dateHeader)
    if (dateMatch) {
      dateStr = dateMatch[1]
      contentStartIndex = i + 1
      continue
    }

    // Look for H2 with title (## Title)
    if (dateStr && !title && line.match(/^##\s+.+$/)) {
      title = line.replace(/^##\s+/, '').trim()
      contentStartIndex = i + 1
      continue
    }

    // Once we have both, stop looking
    if (dateStr && title) {
      // Skip any blank lines after the title
      while (contentStartIndex < lines.length && lines[contentStartIndex].trim() === '') {
        contentStartIndex++
      }
      break
    }
  }

  if (!dateStr) {
    throw new Error('Missing publication date or UTC timestamp in the H1')
  }

  if (!title) {
    throw new Error(`No title header (## Title) found in markdown`)
  }

  const publishedAt = dateStr.replace(/^(\d{2})(\d{2})(\d{2})$/, '20$1-$2-$3')
  const date = new Date(publishedAt)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== publishedAt.slice(0, 10)) {
    throw new Error(`Invalid publication date: ${dateStr}`)
  }

  // Extract content (everything after the title)
  const bodyContent = lines.slice(contentStartIndex).join('\n').trim()
  const html = marked(bodyContent)

  return {
    slug,
    title,
    date,
    publishedAt,
    content: html,
    rawContent: bodyContent
  }
}

/**
 * Get all posts from a directory
 */
export function getPostsFromDirectory(directory) {
  if (!fs.existsSync(directory)) {
    return []
  }

  const files = fs.readdirSync(directory).filter(f => f.endsWith('.md'))
  const posts = []

  for (const file of files) {
    try {
      const post = parseMarkdownFile(path.join(directory, file))
      posts.push(post)
    } catch (err) {
      console.error(`Error parsing ${file}: ${err.message}`)
    }
  }

  // Sort by date descending (newest first)
  return posts.sort((a, b) => b.date - a.date)
}
