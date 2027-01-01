# Security

What the components do for the safety of your app, what your app still has to do, and how this project is checked. This is our own review. It does not replace a test by an independent firm.

## What the components do

| Subject | What happens |
| --- | --- |
| Security policy | Every component works without `unsafe-inline` and `unsafe-eval`, and with Trusted Types. The tests run under the strict policy below |
| Text | Values are always shown as text. No option takes HTML |
| Data | Nothing is sent, nothing is stored, nothing is tracked. No component calls a server |
| Secrets in forms | What people write is not handed to the browser to be restored later. `dz-otp` asks for `one-time-code`. For a password use `type="password"` with `autocomplete="current-password"` or `new-password` |
| Code from a message | `dz-otp` never decides whether a code is right. It shows the answer of your server |

## What your app does

- **Checks everything again on the server.** `required`, `pattern`, `accept` and `limit` help people. They do not stop an attacker.
- **Checks files on the server**, by what is in them and not by their name.
- **Checks the address of a link or a picture** that comes from a user before you put it in `href` or `src`.
- **Sends the headers** below.

```
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; require-trusted-types-for 'script'; trusted-types lit-html
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

Add only the addresses your app needs. If your app brings its own copy of Lit beside `dezuno.js`, write `trusted-types lit-html 'allow-duplicates'`.

## How this project is checked

- The tools that build it have exact versions, and the lock file is used for every install. Install scripts do not run.
- `npm run security` looks for secrets, for dangerous code, for versions that are not exact and for known weaknesses in packages.
- The same check, the tests in three browser engines and a code scan run on GitHub with every change. The actions are pinned to one exact commit, and they may only read.
- Dependabot watches the packages every week.
- A list of every part (SBOM) comes from `npm sbom --sbom-format cyclonedx`.

## When you find a weakness

Please do not open a public issue. Use **Report a vulnerability** under the [Security tab](https://github.com/mibrahimdesign/dezuno-design-system/security) of this repository. Say which version, what happens, and the steps to see it.

The newest version is the one that gets repairs.
