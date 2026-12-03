# twitterapi.io agent skill

The official twitterapi.io skill for AI agents: read public X (Twitter) data with a plain API key, no X developer account or OAuth. It covers profiles, recent posts, search, mentions, followers and posts by ID, and tells the agent what each call costs and how to keep responses small.

## Install

```bash
npx skills add twitterapi-io/twitterapi-io
```

Then set your key: `export TWITTERAPI_IO_API_KEY=...` (get one at https://twitterapi.io/dashboard).

The skill is in [`skills/twitterapi-io/SKILL.md`](skills/twitterapi-io/SKILL.md). The same file is published at https://twitterapi.io/skills/twitterapi-io/SKILL.md.

## Quick start examples

Copy-paste examples in cURL, Python and TypeScript are in [`examples/`](examples/).

## More

- Task-focused skills (advanced search, threads and replies, lists and communities, keyword monitoring and more): [twitterapi-io/x-research-skills](https://github.com/twitterapi-io/x-research-skills)
- MCP server with the same reads as tools: [twitterapi-io/twitterapi-mcp](https://github.com/twitterapi-io/twitterapi-mcp) (hosted version: https://twitterapi.io/twitter-mcp-server)
- API reference: https://docs.twitterapi.io

MIT licensed.
