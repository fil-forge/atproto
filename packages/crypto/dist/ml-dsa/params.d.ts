import { ml_dsa44 } from '@noble/post-quantum/ml-dsa.js';
import { ML_DSA_44_JWT_ALG, ML_DSA_65_JWT_ALG, ML_DSA_87_JWT_ALG } from '../const.js';
export type MlDsaJwtAlg = typeof ML_DSA_44_JWT_ALG | typeof ML_DSA_65_JWT_ALG | typeof ML_DSA_87_JWT_ALG;
/** A FIPS 204 parameter set and its did:key encoding. */
export type MlDsaParams = {
    jwtAlg: MlDsaJwtAlg;
    prefix: Uint8Array;
    publicKeyLength: number;
    signatureLength: number;
    dsa: typeof ml_dsa44;
};
export declare const ML_DSA_44_PARAMS: MlDsaParams;
export declare const ML_DSA_65_PARAMS: MlDsaParams;
export declare const ML_DSA_87_PARAMS: MlDsaParams;
export declare const mlDsaParams: (jwtAlg: string) => MlDsaParams;
//# sourceMappingURL=params.d.ts.map