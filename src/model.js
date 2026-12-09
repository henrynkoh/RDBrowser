export const BIBLE = "https://www.keepbible.com";

export const CHANNEL = {
  title: "Rightly Dividing the Word of Truth",
  handle: "@rightlydividingkjv",
  youtube: "https://www.youtube.com/@rightlydividingkjv",
  welcome: "Welcome to Rightly Dividing the Word of Truth — verse-by-verse exposition of the King James Bible.",
  finds: [
    "344 KJV Bible lessons spanning the entire Word of God",
    "Sound doctrine rightly divided — Law vs. Grace, letter vs. spirit",
    "Daily lessons for new believers and seasoned students alike",
    "Deep study of Paul's epistles, Gospels, Psalms & more",
  ],
  mission: "Equip every believer to rightly divide what God preserved in the King James Bible.",
  close: "Subscribe. New lessons daily.",
  tags: ["#KJVBible", "#RightlyDividing", "#BibleStudy", "#KingJamesVersion"],
};

export const LINKS = [
  { label: "YouTube @rightlydividingkjv", href: "https://www.youtube.com/@rightlydividingkjv" },
  { label: "The words, as written", href: "https://henrynkoh.github.io/rd/" },
  { label: "Study notebook", href: "https://notebook.google.com/notebook/017d2999-f6bc-482f-8dcc-f7697810f870" },
  { label: "Daily Activity & Performance", href: "https://henrynkoh.github.io/rightlydividingkjv/activity.html" },
  { label: "Rightly Dividing KJV Blog", href: "https://rightlydividingkjv.blogspot.com/" },
  { label: "Rightly Dividing KJV Study Hub", href: "https://henrynkoh.github.io/rightlydividingkjv/index.html" },
  { label: "KJV Master Hub", href: "https://henrynkoh.github.io/rightlydividingkjv/master_hub.html" },
  { label: "Mission Control Dashboard", href: "https://henrynkoh.github.io/rightlydividingkjv/dashboard.html" },
  { label: "Rightly Dividing KJV Pages", href: "https://henrynkoh.github.io/rightlydividingkjv/" },
];

export const CHANNELS = [
  { id: "youtube", label: "YouTube" },
  { id: "blog", label: "Blog" },
  { id: "sns", label: "SNS" },
  { id: "newsletter", label: "Newsletter" },
];

export const PATTERNS = [
  {
    id: "long",
    label: "YouTube long-form",
    detail: "Daily lesson for @rightlydividingkjv",
    channel: "youtube",
    sensitive: true,
  },
  {
    id: "short",
    label: "YouTube short-form",
    detail: "One verse, KJV then 흠정역",
    channel: "youtube",
    sensitive: true,
  },
  {
    id: "blog",
    label: "Blog",
    detail: "rightlydividingkjv.blogspot.com",
    channel: "blog",
    sensitive: true,
  },
  {
    id: "sns",
    label: "SNS set",
    detail: "X, Threads, Instagram",
    channel: "sns",
    sensitive: true,
  },
  {
    id: "media",
    label: "Other media",
    detail: "Card, thumbnail, audiogram",
    channel: null,
    sensitive: false,
  },
  {
    id: "letter",
    label: "Newsletter",
    detail: "A letter to the list",
    channel: "newsletter",
    sensitive: true,
  },
];

export const AGENTS = [
  { id: "reader", name: "Reader", role: "Gathers the passage from keepbible.com", kind: "stage", stage: 0 },
  { id: "divider", name: "Divider", role: "Names speaker, audience, and administration", kind: "stage", stage: 1 },
  { id: "longform", name: "Longform", role: "Sets the long teaching", kind: "pattern", patternId: "long" },
  { id: "shorts", name: "Shorts", role: "Cuts one vertical", kind: "pattern", patternId: "short" },
  { id: "scribe", name: "Scribe", role: "Writes the essay", kind: "pattern", patternId: "blog" },
  { id: "herald", name: "Herald", role: "Sets the SNS set", kind: "pattern", patternId: "sns" },
  { id: "framer", name: "Framer", role: "Sets cards and the audiogram", kind: "pattern", patternId: "media" },
  { id: "clerk", name: "Clerk", role: "Sets the newsletter", kind: "pattern", patternId: "letter" },
  { id: "keeper", name: "Keeper", role: "Stops before any secret", kind: "keeper" },
];

export const PASSAGES = [
  {
    id: "2tim-2-15",
    ref: "2 Timothy 2:14–15",
    book: "2 Timothy",
    chapter: 2,
    focus: 15,
    slugs: ["2timothy", "2tim", "ii-timothy"],
    address: "rd://2timothy/2/15",
    source: "https://www.keepbible.com/Bible/Book?r_bn=kjv&book=55&cn=2&r_bn2=hkjv",
    speaker: "Paul",
    audience: "Timothy, who must commit the deposit to faithful teachers",
    administration: "A pastoral charge: study, and rightly divide the word of truth",
    charge: "Study to shew thyself approved unto God. Refuse word-fights that subvert the hearers.",
    cut: [
      "Law and Grace stay on their own sides of the cut.",
      "The letter and the spirit are not blended into one speech.",
      "Profitless disputes stay out of the long-form, the short, and the thread.",
    ],
    verses: [
      {
        n: 14,
        kjv: "Of these things put [them] in remembrance, charging [them] before the Lord that they strive not about words to no profit, [but] to the subverting of the hearers.",
        ko: "그들에게 이것들을 기억하게 하고 그들이 말들로 인해 다투지 말 것을 주 앞에서 그들에게 명하라. 그것은 아무 유익도 끼치지 못하며 오히려 듣는 자들을 멸망시키느니라.",
      },
      {
        n: 15,
        kjv: "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
        ko: "너는 진리의 말씀을 바르게 나누어 너 자신을 하나님께 인정받은 자로, 부끄러울 것이 없는 일꾼으로 나타내도록 연구하라.",
      },
    ],
  },
  {
    id: "2tim-3-16",
    ref: "2 Timothy 3:16–17",
    book: "2 Timothy",
    chapter: 3,
    focus: 16,
    slugs: ["2timothy", "2tim", "ii-timothy"],
    address: "rd://2timothy/3/16",
    source: "https://www.keepbible.com/Bible/Book?r_bn=kjv&book=55&cn=3&r_bn2=hkjv",
    speaker: "Paul",
    audience: "Timothy, who is to continue in the things he has learned",
    administration: "The scriptures given by inspiration, profitable for the man of God",
    charge: "All scripture is profitable for doctrine, reproof, correction, and instruction in righteousness.",
    cut: [
      "Doctrine, reproof, correction, and instruction each keep their own work.",
      "The lesson equips the man of God. It does not add a second authority beside the scriptures.",
      "Daily lessons for new believers and seasoned students use this same profit.",
    ],
    verses: [
      {
        n: 16,
        kjv: "All scripture [is] given by inspiration of God, and [is] profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
        ko: "모든 성경기록은 하나님의 영감에 의해 주어진 것으로 교리와 책망과 바로잡음과 의로 교육하기에 유익하니",
      },
      {
        n: 17,
        kjv: "That the man of God may be perfect, throughly furnished unto all good works.",
        ko: "이것은 하나님의 사람이 완전하게 되어 모든 선한 일에 철저히 갖추어지게 하려 함이라.",
      },
    ],
  },
  {
    id: "eph-3",
    ref: "Ephesians 3:1–9",
    book: "Ephesians",
    chapter: 3,
    focus: 6,
    slugs: ["ephesians", "eph"],
    address: "rd://ephesians/3/6",
    source: "https://www.keepbible.com/Bible/Book?r_bn=kjv&book=49&cn=3&r_bn2=hkjv",
    speaker: "Paul, a prisoner for the Gentiles",
    audience: "Gentiles now told of a mystery kept hidden in other ages",
    administration: "The dispensation of the grace of God given to Paul toward the Gentiles",
    charge: "Make all see the fellowship of the mystery, and keep that body distinct from what earlier ages had already been told.",
    cut: [
      "This was not made known in other ages as it is now revealed.",
      "Gentiles are fellowheirs, of the same body, and partakers of his promise in Christ by the gospel.",
      "Law and Grace stay divided. Do not preach the mystery as if it were the earthly kingdom program.",
    ],
    verses: [
      {
        n: 1,
        kjv: "For this cause I Paul, the prisoner of Jesus Christ for you Gentiles,",
        ko: "이런 까닭으로 너희 이방인들을 위해 예수 그리스도의 갇힌 자가 된 나 바울이 말하노니",
      },
      {
        n: 2,
        kjv: "If ye have heard of the dispensation of the grace of God which is given me to you-ward:",
        ko: "너희를 위해 내게 주어진 하나님의 은혜의 분배 경륜에 대하여 너희가 들었으리라.",
      },
      {
        n: 3,
        kjv: "How that by revelation he made known unto me the mystery; (as I wrote afore in few words,",
        ko: "곧 계시로 그분께서 내게 신비를 알리셨는데 (그것은 내가 전에 몇 마디 말로 적은 것과 같으니라.",
      },
      {
        n: 4,
        kjv: "Whereby, when ye read, ye may understand my knowledge in the mystery of Christ)",
        ko: "너희가 읽을 때에 그것에 의거하여 그리스도의 신비에 대해 내가 알고 있는 바를 깨달을 수 있으리라.)",
      },
      {
        n: 5,
        kjv: "Which in other ages was not made known unto the sons of men, as it is now revealed unto his holy apostles and prophets by the Spirit;",
        ko: "그분께서는 자신의 거룩한 사도들과 대언자들에게 성령을 통해 이제 이 신비를 계시하신 것같이 다른 시대들에서는 사람들의 아들들에게 그것을 알리지 아니하셨는데",
      },
      {
        n: 6,
        kjv: "That the Gentiles should be fellowheirs, and of the same body, and partakers of his promise in Christ by the gospel:",
        ko: "이 신비는 곧 복음에 의해 이방인들이 그리스도 안에서 동료 상속자가 되고 같은 몸에 속하게 되며 그분의 약속에 참여하는 자가 된다는 것이라.",
      },
      {
        n: 7,
        kjv: "Whereof I was made a minister, according to the gift of the grace of God given unto me by the effectual working of his power.",
        ko: "내게 주어진 하나님의 은혜의 선물에 따라 그분의 권능이 효력 있게 활동함에 힘입어 내가 복음의 사역자가 되었노라.",
      },
      {
        n: 8,
        kjv: "Unto me, who am less than the least of all saints, is this grace given, that I should preach among the Gentiles the unsearchable riches of Christ;",
        ko: "그분께서 모든 성도들 중에 가장 작은 자보다 더 작은 나에게 이 은혜를 주신 것은 헤아릴 수 없는 그리스도의 부요하심을 내가 이방인들 가운데서 선포하게 하려 하심이며",
      },
      {
        n: 9,
        kjv: "And to make all [men] see what [is] the fellowship of the mystery, which from the beginning of the world hath been hid in God, who created all things by Jesus Christ:",
        ko: "또 예수 그리스도에 의해 모든 것을 창조하신 하나님 안에 세상이 시작된 이후로 감추어져 온 이 신비에 참여하는 것이 무엇인지 모든 사람들이 보게 하려 하심이라.",
      },
    ],
  },
  {
    id: "1cor-3-10",
    ref: "1 Corinthians 3:10",
    book: "1 Corinthians",
    chapter: 3,
    focus: 10,
    slugs: ["1corinthians", "1cor", "i-corinthians"],
    address: "rd://1corinthians/3/10",
    source: "https://www.keepbible.com/Bible/Book?r_bn=kjv&book=46&cn=3&r_bn2=hkjv",
    speaker: "Paul, a wise masterbuilder",
    audience: "The church at Corinth, where another builds on the foundation already laid",
    administration: "Grace given to Paul to lay the foundation; every builder must take heed",
    charge: "Read the line, the lines beside it, follow one word, and keep the notes apart from the foundation.",
    cut: [
      "The foundation is already laid. The lesson does not lay a second one.",
      "Each format takes heed how it builds on that line.",
      "Notes stay apart from the verse. The verse stays the verse.",
    ],
    verses: [
      {
        n: 10,
        kjv: "According to the grace of God which is given unto me, as a wise masterbuilder, I have laid the foundation, and another buildeth thereon. But let every man take heed how he buildeth thereupon.",
        ko: "내게 주어진 하나님의 은혜에 따라 내가 지혜로운 주 건축자로서 기초를 놓았고 다른 사람이 그 위에 세우되 저마다 어떻게 그 위에 세울지 주의할지니라.",
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: "workman",
    name: "The Workman",
    passageId: "2tim-2-15",
    aim: "Daily lesson from @rightlydividingkjv. Study 2 Timothy 2:15, then fan it into long-form, shorts, the blog, SNS, and the study hubs.",
  },
  {
    id: "scripture",
    name: "All Scripture",
    passageId: "2tim-3-16",
    aim: "2 Timothy 3:16–17. Doctrine, reproof, correction, and instruction, for the 344 lessons that span the Word.",
  },
  {
    id: "mystery",
    name: "The Mystery",
    passageId: "eph-3",
    aim: "Paul’s epistle to the Ephesians. Say what was hidden, to whom it is now revealed, and keep Law and Grace divided.",
  },
  {
    id: "foundation",
    name: "The Foundation",
    passageId: "1cor-3-10",
    aim: "The line at henrynkoh.github.io/rd/. Read it, read the lines beside it, follow one word, and keep the notes apart.",
  },
];

export function passageById(id) {
  return PASSAGES.find((passage) => passage.id === id) || PASSAGES[0];
}

export function patternById(id) {
  return PATTERNS.find((pattern) => pattern.id === id) || null;
}

export function channelLabel(id) {
  return CHANNELS.find((channel) => channel.id === id)?.label || "This desk";
}

function focusVerse(passage) {
  return passage.verses.find((verse) => verse.n === passage.focus) || passage.verses[0];
}

function footer(pattern) {
  if (!pattern.sensitive) return "Local media kit. Nothing was uploaded.";
  return "Not posted. The keeper stops here so a person can approve without the secret entering the draft.";
}

export function quoteVerse(passage, verse) {
  return `${passage.book} ${passage.chapter}:${verse.n}\nKJV\n${verse.kjv}\n흠정역 한글성경전서\n${verse.ko}\nwww.keepbible.com`;
}

export function composeDraft(pattern, passage) {
  const verse = focusVerse(passage);
  const quoted = quoteVerse(passage, verse);
  const cuts = passage.cut.map((line) => `– ${line}`).join("\n");
  const head = `${pattern.label}\n${CHANNEL.title}\n${passage.ref}\n${quoted}`;
  const method = `Speaker: ${passage.speaker}\nAudience: ${passage.audience}\nAdministration: ${passage.administration}\nCharge: ${passage.charge}`;
  const cite = "Scripture in this draft is KJV, then 흠정역 한글성경전서, from www.keepbible.com alone.";

  if (pattern.id === "long") {
    return `${head}\n\nTitle: ${CHANNEL.title} — ${passage.ref}\n\nChapters\n1. Who is speaking, and to whom\n2. The administration in the verse\n3. Law and Grace, letter and spirit\n4. What stays out of the teaching\n5. A close that sends the hearer to the next daily lesson\n\n${method}\n\nThe cut\n${cuts}\n\nSpoken open: Read the KJV, then the 흠정역, name the audience, then teach only what that audience is given.\n\n${cite}\n${footer(pattern)}`;
  }

  if (pattern.id === "short") {
    return `${head}\n\nHook, 3 sec: Study to shew thyself approved unto God.\nOn screen: “${verse.kjv}”\nThen: “${verse.ko}”\nOne cut: ${passage.cut[0]}\nSpoken close: KJV, then 흠정역 한글성경전서.\nCaption: ${passage.ref}. ${CHANNEL.tags.join(" ")}\n\n${cite}\n${footer(pattern)}`;
  }

  if (pattern.id === "blog") {
    return `${head}\n\nLede\n${passage.charge}\n\nThe cut\n${cuts}\n\n${method}\n\nClose\n${CHANNEL.mission} ${CHANNEL.close}\n\n${cite}\n${footer(pattern)}`;
  }

  if (pattern.id === "sns") {
    return `${head}\n\nX\n1/5 ${verse.kjv}\n2/5 ${verse.ko}\n3/5 Speaker: ${passage.speaker}\n4/5 ${passage.cut[1] || passage.cut[0]}\n5/5 ${CHANNEL.mission} ${CHANNEL.tags.join(" ")}\n\nThreads\n${passage.administration}\n\nInstagram\nCaption: ${passage.ref} — ${passage.cut[0]}\nAlt: A quote card with the KJV line, then the 흠정역 line, and www.keepbible.com.\n\n${cite}\n${footer(pattern)}`;
  }

  if (pattern.id === "letter") {
    return `${head}\n\nDear reader,\n\nThis week’s lesson is ${passage.ref}. ${passage.charge}\n\n${cuts}\n\n${CHANNEL.welcome} ${CHANNEL.close}\n\n${cite}\n${footer(pattern)}`;
  }

  return `${head}\n\nThumbnail line: RIGHTLY DIVIDING\nQuote card: “${verse.kjv}”\nThen: “${verse.ko}”\nAudiogram, 20 sec: ${passage.speaker} to ${passage.audience}. ${passage.cut[0]}\n\n${cite}\n${footer(pattern)}`;
}
