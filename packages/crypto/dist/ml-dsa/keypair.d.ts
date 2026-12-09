import type { SupportedEncodings } from 'uint8arrays/to-string';
import type { Keypair } from '../types.js';
import { type MlDsaJwtAlg } from './params.js';
export type { MlDsaJwtAlg } from './params.js';
export type MlDsaKeypairOptions = {
    exportable: boolean;
};
/**
 * An ML-DSA (FIPS 204) keypair for the ML-DSA-44, ML-DSA-65 or ML-DSA-87
 * parameter set. The private key is the 32-byte FIPS 204 seed (ξ), which is
 * what {@link MlDsaKeypair.import} takes and {@link MlDsaKeypair.export}
 * returns.
 *
 * Signatures are pure ML-DSA (not HashML-DSA) over the message bytes, with an
 * empty context string and hedged (randomized) signing.
 *
 * @example
 * ```ts
 * const keypair = await MlDsaKeypair.create('ML-DSA-65')
 * const sig = await keypair.sign(data)
 * await verifySignature(keypair.did(), data, sig, { plugins: mlDsaPlugins })
 * ```
 */
export declare class MlDsaKeypair implements Keypair {
    private exportable;
    jwtAlg: MlDsaJwtAlg;
    private params;
    private secretKey;
    private publicKey;
    private didKey;
    private seed;
    constructor(jwtAlg: MlDsaJwtAlg, seed: Uint8Array, exportable: boolean);
    static create(jwtAlg: MlDsaJwtAlg, opts?: Partial<MlDsaKeypairOptions>): Promise<MlDsaKeypair>;
    static import(jwtAlg: MlDsaJwtAlg, seed: Uint8Array | string, opts?: Partial<MlDsaKeypairOptions>): Promise<MlDsaKeypair>;
    publicKeyBytes(): Uint8Array;
    publicKeyStr(encoding?: SupportedEncodings): string;
    did(): string;
    sign(msg: Uint8Array): Promise<Uint8Array>;
    /** Returns the 32-byte FIPS 204 seed. */
    export(): Promise<Uint8Array>;
}
//# sourceMappingURL=keypair.d.ts.map