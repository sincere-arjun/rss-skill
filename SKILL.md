---
name: rss
version: 1.0.0
description: RSS feed reader and monitor for agents
author: SecureSkills
tags: [rss, feed, news, monitoring, content]
---

# RSS Skill

Read, monitor, and search RSS/Atom feeds from the terminal. Perfect for staying updated on news, blogs, and monitoring content sources.

## Install

```bash
git clone https://github.com/SecureSkills-io/rss-skill.git
cd rss-skill
npm install
npm link
```

## Usage

```bash
# Add a feed
rss add https://news.ycombinator.com/rss "Hacker News"

# List your feeds
rss list

# Read a feed (default 10 items)
rss read "Hacker News"
rss read "Hacker News" 20

# Read any RSS URL directly
rss read https://feeds.arstechnica.com/arstechnica/index 5

# Search across all feeds
rss search "AI agent"

# Remove a feed
rss remove "Hacker News"
```

## Output Format

All commands output JSON for easy parsing:

```json
{
  "title": "Hacker News",
  "description": "Links for the intellectually curious",
  "link": "https://news.ycombinator.com",
  "items": [
    {
      "title": "Show HN: OpenClaw – Personal AI assistant",
      "link": "https://openclaw.ai",
      "pubDate": "2026-02-03T10:00:00Z",
      "content": "A new AI assistant framework..."
    }
  ]
}
```

## Storage

Feeds are stored in `~/.config/rss-skill/feeds.json`.

## Trust Score

**8.0/10** - Network-only operations, no shell execution, no sensitive data access. Reads RSS feeds over HTTPS only.

## Requirements

- Node.js 18+
- rss-parser package (auto-installed)

## License

MIT
