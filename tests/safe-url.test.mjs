import assert from "node:assert/strict";
import test from "node:test";
import { PASSAGES } from "../src/model.js";
import { findPassageByAddress, passageRequest, safeHttps } from "../src/safe-url.js";

test("https addresses are accepted and credentials are stripped by rejection", () => {
  assert.equal(safeHttps("https://example.com/study"), "https://example.com/study");
  assert.equal(safeHttps("http://example.com"), null);
  assert.equal(safeHttps("javascript:alert(1)"), null);
  assert.equal(safeHttps("https://user:secret@example.com"), null);
  assert.equal(safeHttps("not a url"), null);
});

test("a desk link names the passage to open", () => {
  assert.equal(passageRequest("#rd://2timothy/2/15", ""), "rd://2timothy/2/15");
  assert.equal(passageRequest("#rd%3A%2F%2F2timothy%2F2%2F15", ""), "rd://2timothy/2/15");
  assert.equal(passageRequest("", "?address=rd://2timothy/3/16"), "rd://2timothy/3/16");
  assert.equal(passageRequest("#start", ""), "");
});

test("rd addresses resolve only when the verse is in the desk", () => {
  assert.equal(findPassageByAddress("rd://2timothy/2/15", PASSAGES)?.id, "2tim-2-15");
  assert.equal(findPassageByAddress("rd://ephesians/3/6", PASSAGES)?.id, "eph-3");
  assert.equal(findPassageByAddress("rd://ephesians/3/99", PASSAGES), null);
  assert.equal(findPassageByAddress("https://example.com", PASSAGES), null);
});
