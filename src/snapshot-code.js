// Turns a list of ticked items into a short code and back again.
//
// Each item becomes a 3-byte hash of its id, so a code still works after items
// are added or moved around in data.js. The code also has a checksum, so one
// that was cut short or mistyped is refused rather than half restored.

const VERSION = 'v1';

// FNV-1a, folded down to 24 bits.
const hash = (text) => {
  let h = 0x811c9dc5;
  for (const char of text) h = Math.imul(h ^ char.codePointAt(0), 0x01000193) >>> 0;
  return (h >>> 24) ^ (h & 0xffffff);
};

// Three bytes are exactly four characters, so the hashes can just be joined up.
const toText = (number) =>
  btoa(String.fromCharCode(number >>> 16, (number >>> 8) & 255, number & 255))
    .replaceAll('+', '-')
    .replaceAll('/', '_');

export const hashId = (id) => toText(hash(id));

export const encode = (ids) => {
  const body = [...new Set(ids.map(hashId))].sort().join('');
  return `${VERSION}.${hashId(body)}.${body}`;
};

export const isValid = (code) => {
  const [, check, body] = /^v1\.([\w-]{4})\.((?:[\w-]{4})*)$/.exec(code) ?? [];
  return check !== undefined && check === hashId(body);
};

// The ids from `allIds` that are in the code, or null if the code is damaged.
export const decode = (code, allIds) => {
  if (!isValid(code)) return null;
  const hashes = new Set(code.split('.')[2].match(/.{4}/g));
  return allIds.filter((id) => hashes.has(hashId(id)));
};
