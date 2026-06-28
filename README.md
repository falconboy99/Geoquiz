# Red Whale Geoquiz

A standalone geography quiz app inspired by fast answer-entry quiz sites. It includes political and physical geography quiz sets, a dynamic red whale cursor mode, a normal mode, timers, hints, scoring, and Wikipedia article links/summaries for revealed answers.

## Run

```bash
python3 -m http.server 5173
```

Then open:

```text
http://127.0.0.1:5173
```

The app uses local quiz data with Wikipedia article titles and fetches live summaries from Wikipedia's public REST API when answers are revealed.
