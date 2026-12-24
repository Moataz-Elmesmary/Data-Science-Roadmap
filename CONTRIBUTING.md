# Contributing

Thank you for helping keep this roadmap useful. Suggestions in English or Arabic are both welcome.

## Suggest a resource or report a broken link
Open an issue with the **Suggest a resource** template, or send a pull request.

A good resource is:
- **Proven**: recommended by people who used it, not just popular.
- **Free or great value**: mark paid resources clearly.
- **Current**: still maintained, with working links.
- **Legal**: link to the author's or publisher's page, never to pirated copies.

## Where things live
| What | File |
| --- | --- |
| The roadmap you read on GitHub | `README.md` |
| The interactive site (routes, skills check, search) | `docs/index.html`, `docs/styles.css`, `docs/app.js` |
| The 3D scene (black hole, planets, supernovae) | `docs/space.js`, using three.js from `docs/vendor/` |
| Skills in the skills check | `docs/data.js` (`skills`) |
| Every topic, route and resource shown on the site | `docs/data.js` |

### Add a resource to the site
Find the topic in `docs/data.js` and add one line to its `res` list:

```js
["v", "Title of the resource", "https://link", "ar n"],
```

- First value, the kind: `v` video, `c` course, `b` book, `a` article / docs, `x` practice, `t` tool.
- Last value, optional flags separated by spaces: `ar` Arabic, `p` paid, `n` new.

Please add the same resource to `README.md` too, so both stay in sync.

### Preview the site locally
Open `docs/index.html` in a browser. There is no build step.

## Links
A GitHub Action checks every link in `README.md` and `docs/data.js` each week and opens an issue listing anything broken.
