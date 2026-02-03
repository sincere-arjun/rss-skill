#!/usr/bin/env node

/**
 * RSS Skill CLI
 * Read, monitor, and manage RSS feeds
 */

const Parser = require('rss-parser');
const fs = require('fs');
const path = require('path');

const CONFIG_DIR = path.join(require('os').homedir(), '.config', 'rss-skill');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');
const FEEDS_FILE = path.join(CONFIG_DIR, 'feeds.json');

const parser = new Parser();

// Ensure config exists
function ensureConfig() {
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
  }
  if (!fs.existsSync(FEEDS_FILE)) {
    fs.writeFileSync(FEEDS_FILE, JSON.stringify({ feeds: [] }, null, 2));
  }
}

// Load feeds
function loadFeeds() {
  ensureConfig();
  return JSON.parse(fs.readFileSync(FEEDS_FILE, 'utf8'));
}

// Save feeds
function saveFeeds(data) {
  fs.writeFileSync(FEEDS_FILE, JSON.stringify(data, null, 2));
}

// Fetch and parse feed
async function fetchFeed(url, limit = 10) {
  try {
    const feed = await parser.parseURL(url);
    return {
      title: feed.title,
      description: feed.description,
      link: feed.link,
      items: feed.items.slice(0, limit).map(item => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        content: item.contentSnippet || item.content || ''
      }))
    };
  } catch (err) {
    return { error: err.message };
  }
}

// Commands
const commands = {
  // Add a feed
  async add(url, name) {
    if (!url) {
      console.log(JSON.stringify({ error: 'URL required' }, null, 2));
      process.exit(1);
    }
    
    const data = loadFeeds();
    const existing = data.feeds.find(f => f.url === url);
    if (existing) {
      console.log(JSON.stringify({ error: 'Feed already exists', feed: existing }, null, 2));
      process.exit(1);
    }
    
    // Validate by fetching
    const feed = await fetchFeed(url, 1);
    if (feed.error) {
      console.log(JSON.stringify({ error: 'Failed to fetch feed', details: feed.error }, null, 2));
      process.exit(1);
    }
    
    const feedEntry = {
      url,
      name: name || feed.title || 'Untitled',
      added: new Date().toISOString()
    };
    
    data.feeds.push(feedEntry);
    saveFeeds(data);
    
    console.log(JSON.stringify({ 
      success: true, 
      message: 'Feed added',
      feed: feedEntry 
    }, null, 2));
  },

  // List all feeds
  list() {
    const data = loadFeeds();
    console.log(JSON.stringify({ 
      count: data.feeds.length,
      feeds: data.feeds 
    }, null, 2));
  },

  // Read a feed
  async read(urlOrName, limit = 10) {
    if (!urlOrName) {
      console.log(JSON.stringify({ error: 'URL or feed name required' }, null, 2));
      process.exit(1);
    }
    
    // Check if it's a named feed
    const data = loadFeeds();
    const namedFeed = data.feeds.find(f => f.name.toLowerCase() === urlOrName.toLowerCase());
    const url = namedFeed ? namedFeed.url : urlOrName;
    
    const feed = await fetchFeed(url, parseInt(limit));
    console.log(JSON.stringify(feed, null, 2));
  },

  // Remove a feed
  remove(urlOrName) {
    if (!urlOrName) {
      console.log(JSON.stringify({ error: 'URL or feed name required' }, null, 2));
      process.exit(1);
    }
    
    const data = loadFeeds();
    const initialCount = data.feeds.length;
    data.feeds = data.feeds.filter(f => 
      f.url !== urlOrName && 
      f.name.toLowerCase() !== urlOrName.toLowerCase()
    );
    
    if (data.feeds.length === initialCount) {
      console.log(JSON.stringify({ error: 'Feed not found' }, null, 2));
      process.exit(1);
    }
    
    saveFeeds(data);
    console.log(JSON.stringify({ success: true, message: 'Feed removed' }, null, 2));
  },

  // Search within feeds
  async search(keyword) {
    if (!keyword) {
      console.log(JSON.stringify({ error: 'Keyword required' }, null, 2));
      process.exit(1);
    }
    
    const data = loadFeeds();
    const results = [];
    
    for (const feedEntry of data.feeds) {
      const feed = await fetchFeed(feedEntry.url, 20);
      if (!feed.error && feed.items) {
        const matches = feed.items.filter(item => 
          (item.title && item.title.toLowerCase().includes(keyword.toLowerCase())) ||
          (item.content && item.content.toLowerCase().includes(keyword.toLowerCase()))
        );
        if (matches.length > 0) {
          results.push({
            feed: feedEntry.name,
            matches: matches
          });
        }
      }
    }
    
    console.log(JSON.stringify({
      keyword,
      totalMatches: results.reduce((sum, r) => sum + r.matches.length, 0),
      results
    }, null, 2));
  },

  // Show help
  help() {
    console.log(`
RSS Skill CLI - Read and monitor RSS feeds

Usage: rss <command> [options]

Commands:
  add <url> [name]     Add a new RSS feed
  list                 List all subscribed feeds
  read <url|name> [n]  Read feed (default 10 items)
  remove <url|name>    Remove a feed
  search <keyword>     Search across all feeds
  help                 Show this help

Examples:
  rss add https://news.ycombinator.com/rss "Hacker News"
  rss list
  rss read "Hacker News" 5
  rss search "AI agent"

Config stored in: ~/.config/rss-skill/
`);
  }
};

// Main
async function main() {
  const [, , cmd, ...args] = process.argv;
  
  if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
    commands.help();
    return;
  }
  
  if (commands[cmd]) {
    try {
      await commands[cmd](...args);
    } catch (err) {
      console.log(JSON.stringify({ error: err.message }, null, 2));
      process.exit(1);
    }
  } else {
    console.log(JSON.stringify({ error: `Unknown command: ${cmd}` }, null, 2));
    process.exit(1);
  }
}

main();
