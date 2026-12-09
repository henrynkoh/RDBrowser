import assert from "node:assert/strict";
import test from "node:test";
import { PASSAGES, composeDraft, patternById, quoteVerse } from "../src/model.js";

test("every quoted verse is KJV, then 흠정역, from keepbible.com alone", () => {
  for (const passage of PASSAGES) {
    assert.match(passage.source, /^https:\/\/www\.keepbible\.com\//);
    for (const verse of passage.verses) {
      const quoted = quoteVerse(passage, verse);
      assert.match(quoted, new RegExp(`KJV\\n${escapeRegExp(verse.kjv)}`));
      assert.match(quoted, /흠정역 한글성경전서/);
      assert.match(quoted, new RegExp(escapeRegExp(verse.ko)));
      assert.match(quoted, /www\.keepbible\.com/);
      assert.doesNotMatch(quoted, /biblehub|bible-api|niv|개역한글/i);
    }
    const draft = composeDraft(patternById("short"), passage);
    assert.match(draft, /흠정역 한글성경전서/);
    assert.match(draft, /www\.keepbible\.com/);
    assert.match(draft, new RegExp(escapeRegExp(passage.verses.find((verse) => verse.n === passage.focus).kjv)));
  }
});

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
