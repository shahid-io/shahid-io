<a href="https://binarysemaphore.com/engineers/shahid">
  <img src="assets/banner.png" width="100%" alt="Shahid Raza, software engineer at Binary Semaphore, where getting it wrong is expensive. Building AI, from the ground up (17 chapters), inode, notchify and Resume.">
</a>

I work mostly in TypeScript and Go, on the parts of a system where getting it wrong is expensive: authentication and authorization, payments, database transactions, message queues, and concurrency control.

## Binary Semaphore

Not a company: the place where two of us show what we build, host our tools, and write down what we learn. When someone brings us a real problem, we help with that too. My full profile is at [binarysemaphore.com/engineers/shahid](https://binarysemaphore.com/engineers/shahid).

| What | What it is | Links |
| --- | --- | --- |
| **AI, from the ground up** | A guide to building software with a model inside it, in 17 chapters and three parts, read at your own pace. Every section has a diagram, and every chapter has prompts to take it further with any AI.<br>*Python, retrieval, agents, evals, production* | [binarysemaphore.com/ai-stack](https://binarysemaphore.com/ai-stack) |
| **inode** | A CLI knowledge base for notes, secrets, and commands that retrieves by meaning instead of keywords. Vector search plus an LLM, running on your machine by default (Ollama and SQLite), with an optional Postgres/pgvector backend and an MCP server so tools like Claude Code can query it directly.<br>*Go, RAG, pgvector, MCP, Ollama* | [inode.binarysemaphore.com](https://inode.binarysemaphore.com)<br>[source](https://github.com/shahid-io/inode) |
| **notchify** | A developer toolbox that lives in the Mac camera notch: a file shelf, searchable clipboard history, JSON, Base64 and URL formatting, a color picker, and a port inspector that can free a busy port. Runs entirely on-device.<br>*Swift, macOS* | [source](https://github.com/BiSemaphore/notchify) |
| **Resume** | A resume builder where the preview is the PDF. The on-screen preview and the print document run the same pagination module, so page breaks land in the same place on export. 21 templates, GitHub and Google sign-in, row-level security enforced in Postgres.<br>*Next.js, Supabase, PDF* | [resume.binarysemaphore.com](https://resume.binarysemaphore.com) |

**Learn** ([learn.binarysemaphore.com](https://learn.binarysemaphore.com)): study notebooks for people preparing for exams, and topic channels for working through a subject.

### How it is built

The apex site and every product subdomain are served by one Next.js app on Vercel. A proxy reads the request host and routes `inode.`, `resume.`, `learn.` and the admin at `root.` to their own route trees, so adding a product page is a one-line data change plus DNS. Content (threads, the guide's chapters, the topic tree) lives in Postgres and is edited from that admin. Auth and data sit in Supabase, with access rules enforced by row-level security in the database rather than remembered by application code.

### Writing

Engineering threads on [binarysemaphore.com/threads](https://binarysemaphore.com/threads):

- [How semantic search finds things you can't grep](https://binarysemaphore.com/threads/how-semantic-search-works)
- [Giving your knowledge base an MCP server](https://binarysemaphore.com/threads/an-mcp-server-for-your-notes)
- [What a binary semaphore actually is](https://binarysemaphore.com/threads/what-is-a-binary-semaphore)
- [Why TypeScript 7 is written in Go](https://binarysemaphore.com/threads/why-typescript-7-is-written-in-go)

## Stack

**Languages** TypeScript, Go, Python, Java, Swift<br>
**Backend** Node.js, NestJS, Express, REST, GraphQL<br>
**Data** PostgreSQL, MongoDB, Redis, SQLite, Kafka<br>
**Infrastructure** Docker, GitHub Actions, Vercel, Supabase

<details>
<summary><b>Other projects</b></summary>

<br>

- [beeline](https://github.com/shahid-io/beeline): a command palette over 80,000 records that searches entirely in the browser, p95 of 1ms per keystroke. TypeScript.
- [polaris](https://github.com/shahid-io/polaris): flight search across six providers that merges the same flight sold by different sellers into one row. NestJS, Next.js.
- [notebook-kit](https://github.com/shahid-io/notebook-kit): markdown to annotatable study-notebook PDFs with a linter and generated question bank. Python.
- [ascent](https://github.com/BiSemaphore/ascent): a cohort-based learning platform built as microservices with Kafka. NestJS, PostgreSQL, Angular.
- [booking-go](https://github.com/Booking-Go): a multi-tenant slot booking platform. Express, PostgreSQL, MongoDB, Redis.
- [inquiro](https://github.com/shahid-io/inquiro): a reactive Q&A platform. Java, Kafka.
- [orbit-queue](https://github.com/shahid-io/orbit-queue): a job scheduler with cron and retries. Go.
- [Qubit](https://github.com/shahid-io/Qubit): an in-memory key-value store. Go.

**Recently pushed** <sub>(updated weekly by a GitHub Action)</sub>

<!-- recent:start -->
- [shahid-io/copper-lantern](https://github.com/shahid-io/copper-lantern) <sub>pushed 2026-11-29</sub>
- [shahid-io/custodia](https://github.com/shahid-io/custodia) <sub>pushed 2026-10-07</sub>
- [shahid-io/beeline](https://github.com/shahid-io/beeline) <sub>pushed 2026-09-09</sub>
- [shahid-io/notebook-kit](https://github.com/shahid-io/notebook-kit) <sub>pushed 2026-08-30</sub>
- [shahid-io/polaris](https://github.com/shahid-io/polaris) <sub>pushed 2026-08-16</sub>
<!-- recent:end -->

</details>

## Contact

[Email](mailto:shahid@binarysemaphore.com) ·
[LinkedIn](https://linkedin.com/in/shahid-raza-2615b4129/) ·
[X](https://x.com/coderHooon) ·
[Binary Semaphore on GitHub](https://github.com/BiSemaphore)
