import * as uint8arrays from 'uint8arrays';
import { parseDidKey } from './did.js';
import { plugins as defaultPlugins } from './plugins.js';
export const verifySignature = (didKey, data, sig, opts) => {
    const parsed = parseDidKey(didKey, opts);
    if (opts?.jwtAlg && opts.jwtAlg !== parsed.jwtAlg) {
        throw new Error(`Expected key alg ${opts.jwtAlg}, got ${parsed.jwtAlg}`);
    }
    const plugins = opts?.plugins ?? defaultPlugins;
    const plugin = plugins.find((p) => p.jwtAlg === parsed.jwtAlg);
    if (!plugin) {
        throw new Error(`Unsupported signature alg: ${parsed.jwtAlg}`);
    }
    return plugin.verifySignature(didKey, data, sig, opts);
};
export const verifySignatureUtf8 = async (didKey, data, sig, opts) => {
    const dataBytes = uint8arrays.fromString(data, 'utf8');
    const sigBytes = uint8arrays.fromString(sig, 'base64url');
    return verifySignature(didKey, dataBytes, sigBytes, opts);
};
//# sourceMappingURL=verify.js.map