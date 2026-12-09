import type { DidKeyPlugin } from '../types.js';
export declare const mlDsa44Plugin: DidKeyPlugin;
export declare const mlDsa65Plugin: DidKeyPlugin;
export declare const mlDsa87Plugin: DidKeyPlugin;
/**
 * The ML-DSA plugins. They are not in the default plugin list, because ML-DSA
 * is not part of the atproto cryptography specification. Pass them to the
 * did:key helpers and `verifySignature` to accept ML-DSA keys.
 *
 * @example
 * ```ts
 * const plugins = [p256Plugin, secp256k1Plugin, ...mlDsaPlugins]
 * await verifySignature(didKey, data, sig, { plugins })
 * ```
 */
export declare const mlDsaPlugins: DidKeyPlugin[];
//# sourceMappingURL=plugin.d.ts.map