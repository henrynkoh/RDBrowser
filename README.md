# RD Browser

Local desk for rdbrowser.com. The left page is a human browser. The right page is an agent swarm that sets one passage into YouTube long-form, YouTube short-form, a blog, an SNS set, a media kit, and a newsletter.

The desk is the study room for Rightly Dividing the Word of Truth (`@rightlydividingkjv`). Every Bible line is the King James text, then the 흠정역 한글성경전서, and the only Bible link is [www.keepbible.com](https://www.keepbible.com). The product is original. It uses the public working ideas of an agent browser — isolated task spaces, a human handoff before secrets, parallel tasks, and separate channel slots — and it does not copy another product’s site, name, or assets.

## Run

```bash
npm install
npm test
npm run dev
```

Open http://127.0.0.1:5173

## How the desk behaves

- Study, notes, the web, and drafts stay on the left. The address bar accepts `rd://2timothy/2/15` or a plain `https` URL.
- Divide this passage starts a job. The swarm on the right advances on its own.
- Channel secrets are sealed in this browser with AES-GCM. The passphrase is not stored. Agent drafts never receive the secret value.
- A publish step waits until you unlock the vault, confirm that a slot exists, and hand the task back.
- If Ego lite is on this Mac, the web tab can open the human URL in its own task space. The vault is not sent with that request.

## Not included

RD Browser does not post to YouTube or social networks, does not read passwords out of another browser, and does not recover a forgotten passphrase.
