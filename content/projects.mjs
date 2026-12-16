// Facts for /projects, llms.txt and llms-full.txt. Keep every claim checkable
// against the linked repository's README.
export const ventures = [
  {
    id: 'warm', name: 'warm.run', url: 'https://warm.run', status: 'Building, formerly Keelcode',
    summary: 'Coding agents that work through the night and leave a pull request for you to review.',
  },
  {
    id: 'routing', name: 'routing.run', url: 'https://routing.run', status: 'Live since 2025',
    summary: 'An OpenAI-compatible LLM router with zero prompt logging.',
  },
];

export const projects = [
  {
    id: 'terminal-fenster', name: 'terminal-fenster', brand: 'terminal', language: 'Rust', category: 'BrowserApplication',
    summary: 'A real Chromium browser that renders as pixels inside your terminal.',
    body: [
      'Chromium renders offscreen, a Rust core turns the frames into terminal graphics, and your keyboard and mouse become browser input. It is not a text-mode approximation.',
      'It needs a terminal with the Kitty graphics protocol. Ghostty on macOS is the configuration tested end to end. An MCP server lets agents drive the same browser. It is still experimental.',
    ],
    install: './install.sh', installNote: 'From a checkout of the repository',
    links: [['Website', 'https://zent7x.com/terminal-fenster/'], ['Why I built it', '/blog/chromium-in-the-terminal']],
  },
  {
    id: 'grasp', name: 'grasp', brand: 'grasp', language: 'JavaScript', category: 'DeveloperApplication',
    summary: 'Code context for AI agents working in repositories too big for one prompt.',
    body: [
      'grasp indexes symbols, imports and text once, then returns only the source that matters for a task, packed into a token budget. Use it as a CLI or as an MCP server for Claude Code, Cursor or Codex.',
      'On facebook/react it indexed 7,226 files in about 15 seconds. Retrieval is lexical and structural, not semantic. It has no runtime dependencies.',
    ],
    install: 'npm i -g github:zent7x/grasp', installNote: 'Node 18 or newer',
    links: [['Why I built it', '/blog/pack-the-repo-not-the-prompt']],
  },
  {
    id: 'cogrep', name: 'cogrep', brand: 'cogrep', language: 'Rust', category: 'DeveloperApplication',
    summary: 'Local semantic code search. Describe what the code does and find it.',
    body: [
      'cogrep ranks files and symbols by meaning, even when your query shares none of their names. It can also show code similar to a given line and find the same logic written twice.',
      'The embedding model and the index stay on your machine, with no API key. It is built for small and medium repositories, and it complements ripgrep rather than replacing it.',
    ],
    install: 'cargo install --git https://github.com/zent7x/cogrep', installNote: 'Stable Rust toolchain',
    links: [],
  },
  {
    id: 'codemap', name: 'codemap', brand: 'codemap', language: 'JavaScript', category: 'DeveloperApplication',
    summary: 'Any repository as one explorable HTML map.',
    body: [
      'Every file is a point, every import is a line, and size is lines of code. In a git repository, the files that change most stand out.',
      'It reads JavaScript, TypeScript, Vue, Svelte, Python and CSS imports. The output is a single offline HTML file you can send to someone who has never cloned the project.',
    ],
    install: 'node codemap.js /path/to/repo -o map.html --open', installNote: 'From a checkout of the repository',
    links: [['Website', 'https://zent7x.com/codemap/'], ['Sample map', 'https://zent7x.com/codemap/explore.html']],
  },
  {
    id: 'mcp-guard', name: 'mcp-guard', brand: 'guard', language: 'Go', category: 'SecurityApplication',
    summary: 'A security and network MCP server for Claude Code and Cursor.',
    body: [
      'It gives an agent tools that only work on your own machine: Wi-Fi, Bluetooth and USB enumeration, local network discovery, process inspection and secret scanning.',
      'It also audits npm dependencies, TLS certificates, HTTP headers and DNS records, and looks for common malware persistence points.',
    ],
    install: 'npm i -g @zent7x/mcp-guard', installNote: 'npm',
    links: [],
  },
  {
    id: 'tally', name: 'tally', brand: 'tally', language: 'TypeScript', category: 'FinanceApplication',
    summary: 'Private finance planning that stays in your browser.',
    body: [
      'Import bank CSVs, track accounts and net worth, set budgets, and plan around uneven income. There is no sign-up, bank login or backend.',
      'An optional passphrase encrypts the ledger with AES-256-GCM. Backups export as one JSON file.',
    ],
    install: null, installNote: null,
    links: [['Open tally', 'https://zent7x.com/tally/']],
  },
];
