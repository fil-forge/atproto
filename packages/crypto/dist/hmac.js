import { expand, extract } from '@noble/hashes/hkdf';
import { hmac } from '@noble/hashes/hmac';
import { sha256 } from '@noble/hashes/sha256';
export const hmacSha256 = (key, data) => {
    return hmac(sha256, key, data);
};
// The two halves of HKDF, per RFC 5869 §2.2 and §2.3.
export const hkdfExtractSha256 = (salt, ikm) => {
    return extract(sha256, ikm, salt);
};
export const hkdfExpandSha256 = (prk, info, length) => {
    return expand(sha256, prk, info, length);
};
//# sourceMappingURL=hmac.js.map