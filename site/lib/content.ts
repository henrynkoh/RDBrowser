export const verse = {
  ref: "2 Timothy 2:15",
  href: "https://www.keepbible.com/Bible/Book?r_bn=kjv&book=55&cn=2&r_bn2=hkjv",
  kjv: "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
  ko: "너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
};

export const scripture = {
  ref: "2 Timothy 3:16",
  href: "https://www.keepbible.com/Bible/Book?r_bn=kjv&book=55&cn=3&r_bn2=hkjv",
  kjv: "All scripture [is] given by inspiration of God, and [is] profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
  ko: "모든 성경기록은 하나님의 영감에 의해 주어진 것으로 교리와 책망과 바로잡음과 의로 교육하기에 유익하니",
};

export const deskPassageUrl = "http://127.0.0.1:5173/#rd://2timothy/2/15";

export const commands = `git clone https://github.com/henrynkoh/RDBrowser.git
cd RDBrowser
npm install
npm test
npm run dev`;

export const lanes = [
  {
    id: "long",
    title: "Long lesson",
    body: "A full reading of the open passage. The King James line comes first, then the 흠정역.",
  },
  {
    id: "short",
    title: "Short",
    body: "A tight cut of the same verse for a daily lesson. It still cites www.keepbible.com.",
  },
  {
    id: "blog",
    title: "Blog",
    body: "An essay you can paste into Blogger, Naver, Tistory, or WordPress.",
  },
  {
    id: "sns",
    title: "SNS set",
    body: "Facebook, Instagram, and Threads lines, ready for you to post by hand.",
  },
  {
    id: "kit",
    title: "Media kit",
    body: "The title, the verse, and the channel links gathered in one place.",
  },
  {
    id: "letter",
    title: "Letter",
    body: "A newsletter and an email that carry the same cut. Nothing is sent.",
  },
] as const;

export type Post = {
  id: string;
  title: string;
  intro?: string;
  paragraphs: string[];
};

export const posts: Post[] = [
  {
    id: "facebook",
    title: "Facebook",
    intro: "Paste this as a page post. A longer copy lives in ads/facebook.md.",
    paragraphs: [
      "Study to shew thyself approved unto God.",
      "KJV. “Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.”",
      "흠정역 한글성경전서. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "www.keepbible.com",
      "344 King James lessons. Law and Grace stay divided. A new lesson each day.",
      "Watch: https://www.youtube.com/@rightlydividingkjv",
      "#KJVBible #RightlyDividing #BibleStudy #KingJamesVersion",
    ],
  },
  {
    id: "instagram",
    title: "Instagram",
    intro: "Image alt: Magenta RD mark for Rightly Dividing the Word of Truth.",
    paragraphs: [
      "Rightly dividing the word of truth.",
      "KJV. Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "흠정역 한글성경전서. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "2 Timothy 2:15. www.keepbible.com",
      "New lessons daily. Link in bio: https://www.youtube.com/@rightlydividingkjv",
      "#KJVBible #RightlyDividing #BibleStudy #KingJamesVersion",
    ],
  },
  {
    id: "threads",
    title: "Threads",
    paragraphs: [
      "Study to shew thyself approved unto God.",
      "2 Timothy 2:15 KJV, then the 흠정역, both from www.keepbible.com.",
      "344 lessons. New ones daily. https://www.youtube.com/@rightlydividingkjv",
      "#KJVBible #RightlyDividing",
    ],
  },
  {
    id: "blogger",
    title: "Blogger",
    paragraphs: [
      "Title: Study to shew thyself approved unto God",
      "Rightly Dividing the Word of Truth is a verse-by-verse exposition of the King James Bible. Each quoted line is the KJV, then the 흠정역 한글성경전서, and the only Bible source is www.keepbible.com.",
      "2 Timothy 2:15 KJV. Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "흠정역 한글성경전서. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "You will find 344 lessons, Law set beside Grace, and daily study for new believers and seasoned students. Paul’s epistles, the Gospels, and the Psalms are in the set.",
      "2 Timothy 3:16 KJV. All scripture [is] given by inspiration of God, and [is] profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
      "Watch: https://www.youtube.com/@rightlydividingkjv",
      "Blog: https://rightlydividingkjv.blogspot.com/",
      "#KJVBible #RightlyDividing #BibleStudy #KingJamesVersion",
    ],
  },
  {
    id: "naver",
    title: "Naver blog",
    paragraphs: [
      "제목: 진리의 말씀을 바르게 나누는 킹제임스 강해",
      "Rightly Dividing the Word of Truth는 킹제임스 성경을 구절마다 강해합니다. 성경 인용은 www.keepbible.com의 KJV 다음에 흠정역 한글성경전서만 둡니다.",
      "디모데후서 2:15 KJV. Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "흠정역 한글성경전서. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "말씀 전체를 아우르는 344과. 율법과 은혜, 새 신자와 오래된 학생을 위한 매일 강의. 바울 서신, 복음서, 시편을 깊게 읽습니다.",
      "유튜브: https://www.youtube.com/@rightlydividingkjv",
      "학습 허브: https://henrynkoh.github.io/rightlydividingkjv/index.html",
    ],
  },
  {
    id: "tistory",
    title: "Tistory",
    paragraphs: [
      "제목: 오늘 한 구절, 바르게 나누어 읽기",
      "매일 새 강의가 올라옵니다. 먼저 KJV를 읽고, 바로 아래에 흠정역 한글성경전서를 읽습니다. 둘 다 www.keepbible.com에서만 가져옵니다.",
      "디모데후서 2:15. Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "사명: 하나님께서 킹제임스 성경에 보존하신 말씀을 바르게 나누도록 각 신자를 세웁니다.",
      "구독: https://www.youtube.com/@rightlydividingkjv",
      "노트: https://henrynkoh.github.io/rd/",
    ],
  },
  {
    id: "wordpress",
    title: "WordPress",
    paragraphs: [
      "Title: Rightly Dividing the Word of Truth",
      "Welcome. This is a verse-by-verse exposition of the King James Bible.",
      "344 KJV lessons span the whole Word. Doctrine is rightly divided: Law and Grace, letter and spirit. The lessons serve a new believer and a seasoned student. Paul, the Gospels, and the Psalms are studied in the open text.",
      "2 Timothy 2:15 KJV. Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "흠정역 한글성경전서. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "Source: www.keepbible.com",
      "Our mission: equip every believer to rightly divide what God preserved in the King James Bible.",
      "Subscribe. New lessons daily. https://www.youtube.com/@rightlydividingkjv",
    ],
  },
  {
    id: "newsletter",
    title: "Newsletter",
    paragraphs: [
      "Dear reader,",
      "This week’s line is 2 Timothy 2:15. Read the King James text, then the 흠정역 한글성경전서. Both lines come from www.keepbible.com and from nowhere else.",
      "KJV. Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "흠정역. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "The long lesson, the short, and the essay carry this same cut. Law stays on its side. Grace stays on its side.",
      "New lessons daily: https://www.youtube.com/@rightlydividingkjv",
      "Study hub: https://henrynkoh.github.io/rightlydividingkjv/index.html",
    ],
  },
  {
    id: "email",
    title: "Email",
    paragraphs: [
      "Subject: 2 Timothy 2:15, KJV then 흠정역",
      "",
      "Dear friend,",
      "",
      "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
      "",
      "흠정역 한글성경전서. 너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      "",
      "Both lines are from www.keepbible.com.",
      "",
      "Rightly Dividing the Word of Truth is a verse-by-verse King James exposition. 344 lessons. New lessons daily.",
      "",
      "Watch: https://www.youtube.com/@rightlydividingkjv",
      "Study hub: https://henrynkoh.github.io/rightlydividingkjv/index.html",
      "Notebook: https://notebook.google.com/notebook/017d2999-f6bc-482f-8dcc-f7697810f870",
      "",
      "#KJVBible #RightlyDividing #BibleStudy #KingJamesVersion",
    ],
  },
];

export function postText(post: Post) {
  return post.paragraphs.join("\n");
}

export const hubs = [
  { href: "https://www.youtube.com/@rightlydividingkjv", label: "YouTube @rightlydividingkjv" },
  { href: "https://henrynkoh.github.io/rd/", label: "The words, as written" },
  { href: "https://notebook.google.com/notebook/017d2999-f6bc-482f-8dcc-f7697810f870", label: "Study notebook" },
  { href: "https://henrynkoh.github.io/rightlydividingkjv/activity.html", label: "Daily activity" },
  { href: "https://rightlydividingkjv.blogspot.com/", label: "Blogger" },
  { href: "https://henrynkoh.github.io/rightlydividingkjv/index.html", label: "Study hub" },
  { href: "https://henrynkoh.github.io/rightlydividingkjv/master_hub.html", label: "KJV master hub" },
  { href: "https://henrynkoh.github.io/rightlydividingkjv/dashboard.html", label: "Mission control" },
  { href: "https://henrynkoh.github.io/rightlydividingkjv/", label: "Pages" },
  { href: "https://www.keepbible.com/Bible", label: "www.keepbible.com" },
];

export const nav = [
  { href: "#start", label: "Start" },
  { href: "#passage", label: "The verse" },
  { href: "#features", label: "What is here" },
  { href: "#quickstart", label: "Quick start" },
  { href: "#manual", label: "Manual" },
  { href: "#tutorial", label: "Tutorial" },
  { href: "#facebook", label: "Facebook", group: "Posts you can paste" },
  { href: "#instagram", label: "Instagram" },
  { href: "#threads", label: "Threads" },
  { href: "#blogger", label: "Blogger" },
  { href: "#naver", label: "Naver blog" },
  { href: "#tistory", label: "Tistory" },
  { href: "#wordpress", label: "WordPress" },
  { href: "#newsletter", label: "Newsletter" },
  { href: "#email", label: "Email" },
  { href: "#hubs", label: "Study hubs" },
];
