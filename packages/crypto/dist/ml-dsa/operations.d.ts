import type { MlDsaParams } from './params.js';
export declare const ML_DSA_MAX_BASE58_KEY_LENGTH = 3600;
export declare const verifyDidSig: (params: MlDsaParams, did: string, data: Uint8Array, sig: Uint8Array) => Promise<boolean>;
/**
 * Verifies a pure ML-DSA signature (FIPS 204 ML-DSA.Verify, empty context)
 * over `data`. A signature of the wrong length is invalid.
 */
export declare const verifySig: (params: MlDsaParams, publicKey: Uint8Array, data: Uint8Array, sig: Uint8Array) => Promise<boolean>;
//# sourceMappingURL=operations.d.ts.map