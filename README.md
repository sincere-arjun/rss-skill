# RSS Skill for OpenClaw

[![Trust Score](https://img.shields.io/badge/Trust%20Score-8.0%2F10-green)](https://secureskills.io)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Read, monitor, and search RSS/Atom feeds from the terminal. Perfect for agents that need to stay updated on news, blogs, and content sources.

## Features

- ✅ Add and manage multiple RSS feeds
- ✅ Read feeds with customizable item limits
- ✅ Search across all feeds for keywords
- ✅ JSON output for easy parsing
- ✅ No API keys required
- ✅ Clean, auditable codebase

## Quick Start

```bash
# Clone and install
git clone https://github.com/SecureSkills-io/rss-skill.git
cd rss-skill
npm install
npm link

# Add your first feed
rss add https://news.ycombinator.com/rss "Hacker News"

# Read it
rss read "Hacker News" 5
```

## Commands

| Command | Description |
|---------|-------------|
| `rss add <url> [name]` | Add a new RSS feed |
| `rss list` | List all subscribed feeds |
| `rss read <url\|name> [n]` | Read feed (default 10 items) |
| `rss remove <url\|name>` | Remove a feed |
| `rss search <keyword>` | Search across all feeds |
| `rss help` | Show help |

## Examples

```bash
# Add popular tech feeds
rss add https://news.ycombinator.com/rss "Hacker News"
rss add https://feeds.arstechnica.com/arstechnica/index "Ars Technica"
rss add https://www.theverge.com/rss/index.xml "The Verge"

# Read latest items
rss read "Hacker News" 20

# Search for AI-related content
rss search "artificial intelligence"

# Read any RSS URL directly
rss read https://feeds.mozilla.org/firefox 5
```

## Output Format

All commands output structured JSON:

```json
{
  "title": "Hacker News",
  "items": [
    {
      "title": "Show HN: New AI Tool",
      "link": "https://example.com",
      "pubDate": "2026-02-03T10:00:00Z",
      "content": "Article summary..."
    }
  ]
}
```

## Trust & Security

- **Trust Score:** 8.0/10 (Low Risk)
- **Audit Report:** [View Full Audit](AUDIT_REPORT.md)
- **No API keys required**
- **Network-only operations** (HTTPS outbound)
- **No shell execution**

## Requirements

- Node.js 18+
- rss-parser (auto-installed)

## License

MIT © SecureSkills

---

<p align="center">
  <a href="https://secureskills.io">Verified by SecureSkills</a>
</p>
