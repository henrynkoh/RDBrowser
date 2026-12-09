# Rightly Dividing the Word of Truth

Visual guide, built with Next.js and TypeScript, with the manual, tutorial, quick start, and paste-ready posts: [henrynkoh.github.io/RDBrowser](https://henrynkoh.github.io/RDBrowser/)

Local desk for the King James study at [@rightlydividingkjv](https://www.youtube.com/@rightlydividingkjv). The left page is a human browser. The right page is an agent swarm that sets one passage into a long lesson, a short, a blog, an SNS set, a media kit, and a newsletter.

Every Bible line is the King James text, then the 흠정역 한글성경전서. The only Bible link is [www.keepbible.com](https://www.keepbible.com).

## Quick start

```bash
git clone https://github.com/henrynkoh/RDBrowser.git
cd RDBrowser
npm install
npm test
npm run dev
```

Open http://127.0.0.1:5173

Node.js 22 or newer. The longer walk is in [QUICKSTART.md](QUICKSTART.md).

## Guide

- [Manual](MANUAL.md)
- [Tutorial](TUTORIAL.md)
- [Quick start](QUICKSTART.md)
- [Facebook](ads/facebook.md), [Instagram](ads/instagram.md), [Threads](ads/threads.md)
- [Blogger](ads/blogger.md), [Naver](ads/naver.md), [Tistory](ads/tistory.md), [WordPress](ads/wordpress.md)
- [Newsletter](ads/newsletter.md), [Email](ads/email.md)

## How the desk behaves

- Study, notes, the web, and drafts stay on the left. The address bar accepts `rd://2timothy/2/15` or a plain `https` URL.
- Divide this passage starts a job. The swarm on the right advances on its own.
- Channel secrets are sealed in this browser with AES-GCM. The passphrase is not stored. Agent drafts never receive the secret value.
- A publish step waits until you unlock the vault, confirm that a slot exists, and hand the task back.
- If Ego lite is on this Mac, the web tab can open the human URL in its own task space. The vault is not sent with that request.

## Not included

RD Browser does not post to YouTube or social networks, does not read passwords out of another browser, and does not recover a forgotten passphrase.
