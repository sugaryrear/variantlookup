'use strict';

const dnaComplement = {A: 'T', T: 'A', C: 'G', G: 'C'};
const diploidFlags = ['-/-', '+/-', '+/+'];
const callKey = call => [...call].sort().join('');
const cleanCall = call => call.trim().toUpperCase().replace(/[−–]/g, '-').replace(/\s/g, '');
const reportFlag = call => /^[+-](?:\/[+-])?$/.test(call)
    ? (call === '-/+' ? '+/-' : call) : undefined;

function buildGenotypeModel(variant) {
    const {referenceAllele, variantAllele} = variant;
    const calls = variant.alleles ?? (variant.genotypes ? Object.keys(variant.genotypes)
        : referenceAllele && variantAllele
            ? [referenceAllele.repeat(2), referenceAllele + variantAllele, variantAllele.repeat(2)]
            : []);
    const conventional = new Map(calls.map(call => [callKey(call), call]));
    const bases = [...new Set(calls.join(''))];
    // Three diploid calls establish a complete pair. Some X-linked rows also list single calls.
    const complete = bases.length === 2 && bases.every(base => conventional.has(base + base))
        && conventional.has(callKey(bases.join('')));
    const opposite = new Map();
    const equivalents = new Map();
    if (complete && bases.every(base => Object.hasOwn(dnaComplement, base))) {
        for (const call of calls) {
            const equivalent = callKey([...call].map(base => dnaComplement[base]).join(''));
            opposite.set(equivalent, call);
            const preferred = variant.oppositeHeterozygote;
            equivalents.set(call, preferred && callKey(preferred) === equivalent ? preferred : equivalent);
        }
    }
    const statusByCall = new Map();
    if (variant.flagsCountVariant && complete) {
        for (const call of calls.filter(value => value.length === 2)) {
            const copies = [...call].filter(base => base === variantAllele).length;
            statusByCall.set(call, diploidFlags[copies]);
        }
    }
    return {calls, conventional, opposite, equivalents, complete, statusByCall};
}

const variantsByRsid = new Map(Object.values(geneKnowledge).flatMap(record =>
    record.variants.filter(variant => variant.rsid).map(variant => [variant.rsid, variant])));
const genotypeModels = new WeakMap();

function genotypeModel(variant) {
    if (!genotypeModels.has(variant)) genotypeModels.set(variant, buildGenotypeModel(variant));
    return genotypeModels.get(variant);
}

function normalizeGenotype(variant, input, strand = 'auto') {
    const value = cleanCall(input);
    if (!value) return {kind: 'empty'};
    const {conventional, opposite, equivalents, complete, statusByCall} = genotypeModel(variant);
    const flag = reportFlag(value);
    if (flag) {
        const call = [...statusByCall].find(([, status]) => status === flag)?.[0];
        return call ? {kind: 'valid', call, equivalent: equivalents.get(call), status: flag, flag} : {kind: 'flag', flag};
    }
    if (!/^[ACGTIDLS](?:\/?[ACGTIDLS])?$/.test(value)) return {kind: 'invalid'};
    const key = callKey(value.replace('/', ''));
    const direct = strand === 'opposite' ? undefined : conventional.get(key);
    const reversed = strand === 'conventional' ? undefined : opposite.get(key);
    if (direct && reversed && direct !== reversed) return {kind: 'strand'};
    const call = direct ?? reversed;
    if (!call) return {kind: complete ? 'invalid' : 'unverified'};
    if (!complete && strand === 'auto') return {kind: 'unverified'};
    return {kind: 'valid', call, equivalent: equivalents.get(call), status: statusByCall.get(call), translated: !direct};
}

function genotypeOptions(variant) {
    const {calls, conventional, opposite, equivalents, complete, statusByCall} = genotypeModel(variant);
    const options = complete ? calls.map(call => ({
        value: call, label: call, strand: 'conventional',
    })) : [];
    for (const [key, call] of opposite) {
        const value = equivalents.get(call);
        if (conventional.has(key)) {
            if (conventional.get(key) !== call) {
                options.find(option => option.value === key).label = `${value} (lookup strand)`;
                options.push({value, label: `${value} (${call}, opposite strand)`, strand: 'opposite'});
            }
        } else {
            options.push({value, label: `${value} (${call})`, strand: 'opposite'});
        }
    }
    for (const flag of diploidFlags.filter(value => [...statusByCall.values()].includes(value))) {
        options.push({value: flag, label: flag});
    }
    return options;
}

function genotypeIssue(result) {
    switch (result.kind) {
        case 'strand': return 'These letters fit both DNA strands. Check the report’s strand before selecting a strand-specific result.';
        case 'unverified': return 'The lookup does not have a verified allele set for this variant.';
        case 'invalid': return 'These allele letters are not supported for this variant.';
        case 'flag': return 'Check your report’s legend before translating this flag to allele letters.';
        default: return '';
    }
}
