# LLM Quantization Survey · website-v1

Homepage with light/dark theme, responsive layout, and two interactive tables:

1. **Table 1** — methods in the unified design space (`data/methods.json`)
2. **Benchmark results** — WikiText-2 weight-only perplexity (`data/perplexity.json`)

## Preview

```bash
cd website-v1
python3 -m http.server 1342 --bind 127.0.0.1
```

Open `http://127.0.0.1:1342/`.

Needs a local HTTP server so `fetch()` can load the JSON tables.
