/**
 * Format date for display (YYYY.MM.DD)
 */
export function formatDate(date) {
  return isoDate(date).replace(/-/g, '.')
}

export function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

/**
 * Shared footer HTML
 */
const fontStylesheetHref = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..600&display=swap'

function fontLinksHtml() {
  return `  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="${fontStylesheetHref}" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link href="${fontStylesheetHref}" rel="stylesheet"></noscript>`
}

function footerHtml() {
  return `  <footer class="site-footer">
    <div class="footer-links">
      <a href="https://github.com/nick1udwig" target="_blank" rel="noopener noreferrer">GitHub</a>
      <span class="footer-separator">/</span>
      <a href="https://x.com/nick1udwig" target="_blank" rel="noopener noreferrer">X</a>
      <span class="footer-separator">/</span>
      <a href="/pdfs/resume.pdf" download="26-nick-ludwig-resume.pdf">Resume</a>
    </div>
    <p class="footer-text">&copy; Nick Ludwig</p>
  </footer>`
}

/**
 * HTML template for a single blog/tech post
 */
export function postTemplate(title, date, content, section = 'blog', publishedAt = isoDate(date)) {
  const time = publishedAt.includes('T') ? ` ${publishedAt.slice(11, 19)} UTC` : ''
  const backLink = section === 'tech' ? '/tech' : '/#journal'
  const backText = section === 'tech' ? 'all technical writing' : 'back to journal'

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} - Nick Ludwig</title>

${fontLinksHtml()}

  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/styles/blog.css">
</head>
<body>
  <div class="reading-progress" aria-hidden="true"></div>

  <article class="post-container">
    <a href="${backLink}" class="back-link">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 12H5M12 19l-7-7 7-7"/>
      </svg>
      ${backText}
    </a>

    <header class="post-header">
      <h1 class="post-title">${escapeHtml(title)}</h1>
      <time class="post-date" datetime="${publishedAt}">${formatDate(date)}${time}</time>
    </header>

    <div class="post-content">
      ${content}
    </div>
  </article>

${footerHtml()}

  <script>
    (function() {
      var bar = document.querySelector('.reading-progress');
      if (!bar) return;
      var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) { bar.style.display = 'none'; return; }
      var ticking = false;
      function updateProgress() {
        ticking = false;
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
        bar.style.transform = 'scaleX(' + (pct / 100) + ')';
      }
      window.addEventListener('scroll', function() {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      }, { passive: true });
      updateProgress();
    })();
  </script>
</body>
</html>`
}

/**
 * Generate list HTML for posts
 */
export function generatePostList(posts, urlPrefix) {
  if (posts.length === 0) {
    return '      <li class="journal-entry"><span class="entry-title">No posts yet</span></li>'
  }

  return posts
    .map(post => {
      const formattedDate = formatDate(post.date)
      const publishedAt = post.publishedAt ?? isoDate(post.date)
      return `      <li class="journal-entry">
        <time class="entry-date" datetime="${publishedAt}">${formattedDate}</time>
        <a href="${urlPrefix}/${post.slug}" class="entry-title">${escapeHtml(post.title)}</a>
      </li>`
    })
    .join('\n')
}

/**
 * Generate list page HTML
 */
export function listPageTemplate(title, posts, urlPrefix, section) {
  const listHtml = generatePostList(posts, urlPrefix)

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} - Nick Ludwig</title>

${fontLinksHtml()}

  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/styles/blog.css">
</head>
<body>
  <section class="journal-section" style="padding-top: 4rem;">
    <a href="/" class="back-link" style="margin-bottom: 2rem; display: inline-flex;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 12H5M12 19l-7-7 7-7"/>
      </svg>
      back to home
    </a>

    <h2 class="journal-heading">${escapeHtml(title)}</h2>
    <ul class="journal-list">
${listHtml}
    </ul>
    ${section === 'tech' ? '<a class="archive-link" href="https://gist.github.com/nick1udwig">All public gists on GitHub</a>' : ''}
  </section>

${footerHtml()}
</body>
</html>`
}

/**
 * Inject post lists into index.html
 */
export function injectPostLists(indexHtml, blogPosts, techPosts) {
  const blogListHtml = generatePostList(blogPosts, '/blog')
  const techListHtml = generatePostList(techPosts, '/tech')

  // Replace the Blog section
  let result = indexHtml.replace(
    /(<h2 class="journal-heading">Blog<\/h2>\s*<ul class="journal-list">)[\s\S]*?(<\/ul>)/,
    `$1\n${blogListHtml}\n    $2`
  )

  // Replace the Technical Writing section
  result = result.replace(
    /(<h2 class="journal-heading">Technical Writing<\/h2>\s*<ul class="journal-list">)[\s\S]*?(<\/ul>)/,
    `$1\n${techListHtml}\n    $2`
  )

  return result
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }
  return text.replace(/[&<>"']/g, char => map[char])
}
