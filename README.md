# Itransition Task 3

A Node.js HTTP endpoint that computes the least common multiple using Euclid's algorithm and BigInt. No external dependencies.

## Run locally

Tested with Node.js 22. Run `npm test` to check the arithmetic and HTTP responses. Run `npm start` to start the local server, then try these requests in another terminal.

```sh
curl 'http://127.0.0.1:3000/api/georgyrevazashvili_yandex_ru?x=6&y=8'
# 24
curl 'http://127.0.0.1:3000/api/georgyrevazashvili_yandex_ru?x=0&y=8'
# NaN
```

## Input and output

Supply exactly one `x` and one `y` as positive decimal integers. Leading zeros are allowed. Missing or repeated parameters, zero, signs, whitespace, fractions and scientific notation produce `NaN`. GET responses use HTTP 200 and plain text with no trailing newline. Other methods return HTTP 405.

## Vercel

Import the repository root using the Other preset. The function in `api/georgyrevazashvili_yandex_ru.js` serves the same path as the local server. Check the production URL with the examples above before submitting.
