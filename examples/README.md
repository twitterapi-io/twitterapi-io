# Quick start examples

Each example looks up a profile and runs one search. Set your key first (get one at https://twitterapi.io/dashboard):

```bash
export TWITTERAPI_IO_API_KEY=your_key
```

| File | Run |
|---|---|
| [`curl.sh`](curl.sh) | `bash curl.sh` |
| [`python_quickstart.py`](python_quickstart.py) | `python3 python_quickstart.py` (standard library only) |
| [`typescript_quickstart.ts`](typescript_quickstart.ts) | `npx tsx typescript_quickstart.ts` (Node 18+) |

Every request sends the key in the `x-api-key` header. Search results are paged: pass `next_cursor` back as `cursor` to get the next page. Full reference: https://docs.twitterapi.io
