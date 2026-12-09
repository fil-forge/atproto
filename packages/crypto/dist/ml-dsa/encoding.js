// @NOTE ML-DSA public keys have a single raw encoding, so "compressing" and
// "decompressing" only check the length.
export const checkPubkeyLength = (params, pubkeyBytes) => {
    if (pubkeyBytes.length !== params.publicKeyLength) {
        throw new Error(`Expected ${params.publicKeyLength} byte ${params.jwtAlg} pubkey`);
    }
    return pubkeyBytes;
};
//# sourceMappingURL=encoding.js.map