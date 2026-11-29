---
title: "Building a note sharing system for free"
date: 2026-01-21
description: "Why i built my own note sharing system using Obsidian, GitHub, and Cloudflare Workers."
---

## Context

I had used Notion for years, but my notes lived on someone else's platform. I switched to [Obsidian](https://obsidian.md/), which keeps notes as plain Markdown files, and synced them across devices with GitHub.

One thing was still missing: sharing. At work, shared docs often ended up with broken links or messy permissions. I wanted my notes to stay private by default, with the option to publish any of them on my own domain, so I built this system. *Here's an example: [a public note on notes.imadbourouche.site](https://notes.imadbourouche.site/public/Public_note.md)*

---

## Why I built this

- **Owning my data:** My notes are just `.md` files on my disk, versioned in Git. If a platform goes down or changes its pricing, I lose nothing.
- **Stable links:** Shared notes live on my own subdomain, so a link I send a colleague points somewhere I control.
- **The joy of engineering:** Markdown rendering, the GitHub API, and Cloudflare Workers at the edge made it a fun technical challenge.

---

## Technical Implementation

I wanted this notes-sharing system to be as simple as possible. The system is designed to be "serverless" and lightweight. I wanted to be able to edit a note on my phone or laptop, have my website update automatically, and easily share notes with the public.

### Global Architecture

![architecture](/architecture.webp)

1. **The Source (Obsidian):** I write and organize everything in Obsidian. It provides a beautiful local interface and supports standard Markdown. Its local-first approach ensures my data is always accessible, even offline.

2. **The Hosting (GitHub):** When I save a note, I push it to a private GitHub repository (using the Obsidian Git plugin). This acts as my database and version control system. GitHub provides improved reliability and a granular history of changes compared to a traditional database, and best of all, it's free.

3. **The Proxy (Cloudflare Workers):** I chose Cloudflare Workers as a proxy between GitHub and my website for performance and simplicity. It will handle:
	- Authentication and permissions.
	- Fetching the raw Markdown file from the GitHub API.
	- Parsing the Markdown and rendering it into clean HTML on the fly.
	- Publishing/Unpublishing of notes.
	- Security (storing private keys) and rate limiting.
	- Running at the edge ensures minimal latency for anyone accessing the notes.

### Sharing Notes

![sharing-notes](/sharing-notes.webp)

I use **Cloudflare's Key-Value (KV) storage** to manage the "Publish/Unpublish" status of notes.

*   **Why KV?** It decouples the content (GitHub) from the access state (KV). This allows for instant toggling of visibility and supports Time-to-Live (TTL) natively, which is perfect for temporary or permanent shares.

1.  **Publish:** When I click the publish button, I choose a TTL (Time To Live). The worker updates the note's status in the KV store (e.g., `blog-path: { public: true, expiresIn: 24h }`).

2.  **Unpublish:** When I click unpublish, the worker removes the note from the KV store, instantly revoking public access.

---

## Design Analysis

Every architecture involves trade-offs. Here is a look at the pros and cons of this system:

### The Pros

*   **Blazing Fast:** Cloudflare Workers run at the "edge" (close to the user), meaning minimal latency. Plus, the free tier handles up to 100,000 requests per day.

*   **Zero Infrastructure:** No servers to patch, no databases to manage, and almost zero cost.

*   **Data Control & Security:** Since the source is a private GitHub repo, the only "door" to my data is the Worker code I wrote.

*   **Full Customization:** I control the system so i can make my notes look exactly how I want.

*   **Offline First:** Since Obsidian is local, I can write without an internet connection and sync later.

*   **Version History:** Git provides a complete changelog of every note, something difficult to achieve with standard databases.

### The Cons

*   **API Rate Limits:** Relying on the GitHub API means I have to be mindful of request limits (though caching helps).

*   **Searchability:** Implementing a full-text search across all notes is more difficult in a serverless environment than in a traditional database.

*   **Single Point of Failure:** If GitHub's API goes down, the website cannot fetch content.

*   **No Real-time Collaboration:** Unlike Google Docs, multiple people cannot edit the same note simultaneously in real-time.

*   **Limited Observability:** Currently, there is no logging or alerting to notify if the Worker fails.

*   **Complexity:** Unlike Notion, if something breaks, I’m the one who has to fix the code.

*   **Predictible URLs:** For now the url of the public note is predictible using the path of the note.

---

## Final Thoughts

Building this system was a fun project. Most importantly, I now own my data and i am responsible for it (despite using GitHub as a database 🙂).

If you’re tired of "renting" your data from big platforms, I highly encourage you to try building your own small corner of the web. This is just a first step, but I'll continue to Improving this system and explore ways to own my digital footprint.
