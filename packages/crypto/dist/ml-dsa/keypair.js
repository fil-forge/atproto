import { fromString as ui8FromString, toString as ui8ToString, } from 'uint8arrays';
import * as did from '../did.js';
import { randomBytes } from '../random.js';
import { mlDsaParams } from './params.js';
import { mlDsaPlugins } from './plugin.js';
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
export class MlDsaKeypair {
    constructor(jwtAlg, seed, exportable) {
        this.exportable = exportable;
        if (seed.length !== 32) {
            throw new Error('Expected 32 byte ML-DSA seed');
        }
        this.seed = seed.slice();
        this.params = mlDsaParams(jwtAlg);
        this.jwtAlg = this.params.jwtAlg;
        const { secretKey, publicKey } = this.params.dsa.keygen(seed);
        this.secretKey = secretKey;
        this.publicKey = publicKey;
        // @NOTE base58btc-encoding a key this size is not free, so do it once
        this.didKey = did.formatDidKey(this.jwtAlg, publicKey, {
            plugins: mlDsaPlugins,
        });
    }
    static async create(jwtAlg, opts) {
        const { exportable = false } = opts || {};
        return new MlDsaKeypair(jwtAlg, randomBytes(32), exportable);
    }
    static async import(jwtAlg, seed, opts) {
        const { exportable = false } = opts || {};
        const seedBytes = typeof seed === 'string' ? ui8FromString(seed, 'hex') : seed;
        return new MlDsaKeypair(jwtAlg, seedBytes, exportable);
    }
    publicKeyBytes() {
        return this.publicKey;
    }
    publicKeyStr(encoding = 'base64pad') {
        return ui8ToString(this.publicKey, encoding);
    }
    did() {
        return this.didKey;
    }
    async sign(msg) {
        return this.params.dsa.sign(msg, this.secretKey);
    }
    /** Returns the 32-byte FIPS 204 seed. */
    async export() {
        if (!this.exportable) {
            throw new Error('Private key is not exportable');
        }
        return this.seed;
    }
}
//# sourceMappingURL=keypair.js.map