import type { DidKeyOptions } from './types.js';
export type ParsedMultikey = {
    jwtAlg: string;
    keyBytes: Uint8Array;
};
export declare const parseMultikey: (multikey: string, opts?: DidKeyOptions) => ParsedMultikey;
export declare const formatMultikey: (jwtAlg: string, keyBytes: Uint8Array, opts?: DidKeyOptions) => string;
export declare const parseDidKey: (did: string, opts?: DidKeyOptions) => ParsedMultikey;
export type DidKey = `did:key:${string}`;
export declare function formatDidKey(jwtAlg: string, keyBytes: Uint8Array, opts?: DidKeyOptions): DidKey;
export declare function formatDidVerificationMethod(key: {
    type: string;
    publicKeyMultibase: string;
}): DidKey;
//# sourceMappingURL=did.d.ts.map