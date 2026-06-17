# mycelium-for-openaec

A [Mycelium](https://connectivespine.org) connector for **OpenAEC Studio** — IFCX/BCF element records keyed by `ifcGuid`.

## Install

```sh
npm install
```

## Run

```sh
node connector.mjs
```

Should print `"conformant": true`.

## Wire it to real OpenAEC

Replace `fetchSource()` in `connector.mjs` with a call to the OpenAEC Studio API (IFCX feed, BCF topics). Keep the field shape — the spine adapter normalises and conformance-checks the rest.

## Reference

- [Mycelium spec](https://connectivespine.org/spec/)
- [mycelium-sdk on npm](https://www.npmjs.com/package/mycelium-sdk)

## License

Apache-2.0
