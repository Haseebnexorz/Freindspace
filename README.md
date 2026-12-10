# FriendSpace

A small, responsive front-end prototype for a private friends app with only two main areas: **Chat** and **Profile**.

## Project files

- `index.html` — page structure and screen markup
- `style.css` — responsive visual styling
- `script.js` — front-end demo interactions
- `README.md` — setup notes and limitations

## Run locally

No build tools are required.

1. Download and unzip the project.
2. Open `index.html` in a modern browser.
3. Select **Continue**, then use the demo login form.
4. Try the Chat tab, sample one-to-one conversations, Group Chat, and Profile editing.

You can also use a local development server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Important security and functionality status

This is a **front-end prototype only**. It does not yet provide:

- Real user registration, login, or email verification
- A server-side limit of exactly seven approved accounts
- Messages delivered between different devices
- End-to-end encryption
- Secure key creation, exchange, rotation, or recovery
- A production-ready group messaging protocol

The “End-to-end encryption design preview” label is illustrative only. Do not enter real passwords, private messages, or personal information into this prototype.

## Recommended production architecture

For a real seven-person private app:

1. Use a trusted authentication provider with email verification and invitation-only registration.
2. Enforce the seven-member cap on the server, not in browser JavaScript.
3. Use a vetted end-to-end encryption protocol/library for both one-to-one and group messages. Do not invent a custom cryptographic scheme.
4. Keep private keys on user devices; never upload plaintext private keys to the server.
5. Store only ciphertext and the minimum routing metadata required by the server.
6. Apply strict database access policies and test them with every member role.
7. Add secure device enrollment, key-change warnings, backups/recovery choices, rate limits, logging that avoids message contents, and an independent security review.

A backend and deployment configuration must be implemented and tested before describing FriendSpace as secure or encrypted.
