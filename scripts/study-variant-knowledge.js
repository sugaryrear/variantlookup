'use strict';

// Keep the source's marker inventory distinct from interpretations supported for specific genotypes.
const studyGeneFunctions = {
    ABCA1: 'Moves cholesterol and phospholipids out of cells and helps form HDL.',
    ACTN3: 'Makes alpha-actinin-3, a structural protein in fast skeletal muscle fibers.',
    ADH1B: 'Helps oxidize ethanol to acetaldehyde.',
    ALDH2: 'Helps convert acetaldehyde to acetate.',
    AOC1: 'Makes diamine oxidase, which contributes to histamine breakdown in the gut.',
    APOA5: 'Helps regulate the amount of triglycerides in the blood.',
    CBS: 'Uses vitamin B6 to help convert homocysteine into cystathionine.',
    CTH: 'Helps make cysteine from cystathionine.',
    CYP1B1: 'Oxidizes steroid hormones and other substrates.',
    CYP2C9: 'Metabolizes many drugs, including S-warfarin and some NSAIDs.',
    CYP2C19: 'Helps metabolize several drugs and activate clopidogrel.',
    CYP2D6: 'Helps metabolize many medications, including conversion of codeine to morphine.',
    GC: 'Makes vitamin D–binding protein, which carries vitamin D metabolites in blood.',
    GGT1: 'Encodes gamma-glutamyltransferase, an enzyme involved in glutathione metabolism.',
    GGH: 'Removes glutamate residues from folates and some antifolate drugs.',
    GPX1: 'Uses glutathione to help reduce hydrogen peroxide and other peroxides.',
    GSTP1: 'Conjugates glutathione to certain reactive compounds.',
    HFE: 'Helps regulate intestinal iron absorption through iron signaling.',
    HNF1A: 'Regulates gene expression in tissues including liver and pancreatic beta cells.',
    IL6: 'Encodes interleukin-6, a cytokine involved in inflammation and immune signaling.',
    LCT: 'Makes lactase, the intestinal enzyme that splits lactose.',
    LIPF: 'Encodes gastric lipase, which helps digest dietary triglycerides in the stomach.',
    LPL: 'Breaks down triglycerides in circulating lipoproteins.',
    MAT1A: 'Makes S-adenosylmethionine from methionine and ATP, chiefly in the liver.',
    MC4R: 'Encodes the melanocortin-4 receptor, which helps regulate satiety and energy balance.',
    MCM6: 'Encodes a DNA replication protein. Nearby regulatory sites within MCM6 can influence LCT expression.',
    MTNR1B: 'Encodes a melatonin receptor involved in circadian signaling and insulin secretion.',
    NPY: 'Encodes neuropeptide Y, a signal involved in appetite and energy regulation.',
    NQO1: 'Reduces quinones through a two-electron reaction.',
    PEMT: 'Produces phosphatidylcholine by methylating phosphatidylethanolamine.',
    PLIN1: 'Encodes perilipin-1, a lipid-droplet protein that helps regulate fat breakdown.',
    PPM1K: 'Encodes a mitochondrial phosphatase involved in branched-chain amino acid metabolism.',
    SLC19A2: 'Encodes a thiamine transporter.',
    SLC19A3: 'Encodes a thiamine transporter.',
    TCF7L2: 'Encodes a transcription factor involved in Wnt signaling and glucose regulation.',
    TCN1: 'Encodes haptocorrin, a protein that binds vitamin B12.',
    TMPRSS6: 'Helps regulate hepcidin, an important controller of iron absorption.',
};

const studyGuidance = {
    rs4633: {CT: {encourage: 'Adequate dietary magnesium, consistent sleep, and stress management.', avoid: 'Using H62H alone to infer COMT enzyme activity.'}},
    rs4680: {AG: {encourage: 'Regular exercise, consistent sleep, and stress reduction.'}},
    rs731236: {CT: {encourage: 'Get adequate vitamin D through food and discuss testing if you have a deficiency risk.'}},
    rs1544410: {AG: {encourage: 'Discuss vitamin D testing if symptoms or deficiency risk warrant it.'}},
    rs2228570: {CT: {encourage: 'Vitamin D sufficiency and regular resistance exercise.'}},
    rs7975232: {GT: {encourage: 'Maintain adequate vitamin D intake.'}},
    rs6323: {TT: {encourage: 'Consistent sleep, regular exercise, and support for ongoing mood or sleep symptoms.'}},
    rs1801133: {CC: {encourageFoods: 'Leafy vegetables, beans and other folate-rich foods.'}},
    rs1801131: {AC: {encourage: 'Leafy greens, legumes, and adequate riboflavin from your diet.'}},
    rs1801394: {GG: {encourage: 'Adequate dietary riboflavin. If B12 deficiency is suspected, discuss B12 and related lab markers.'}},
    rs3733890: {AG: {encourageFoods: 'Eggs and other choline sources, beets, spinach, quinoa, and adequate protein.'}},
    rs234706: {CC: {encourage: 'Adequate dietary vitamin B6 and balanced protein intake.'}},
    rs1801181: {TT: {encourage: 'Adequate dietary vitamin B6. Assess elevated homocysteine in clinical context.', avoid: 'Restricting sulfur-rich foods on the basis of this SNP.'}},
    rs1650697: {AG: {encourage: 'Folate-rich foods such as leafy greens, beans and asparagus.', avoid: 'High-dose folic acid without a medical indication.'}},
    rs2236225: {AG: {encourage: 'Eggs, fish, legumes and leafy greens provide choline or folate.'}},
    rs526934: {AG: {encourage: 'Adequate B12 through food or fortified foods.'}},
    rs3749034: {AA: {encourage: 'Regular exercise, consistent sleep, and stress management.', avoid: 'Excess caffeine if it worsens anxiety or sleep.'}},
    rs762551: {AA: {encourage: 'If you use caffeine, consider taking it earlier in the day to protect sleep.', avoid: 'Escalating caffeine intake based on a genetic result.'}},
    rs1056827: {AC: {encourage: 'A varied diet that includes vegetables such as broccoli and cauliflower.', avoid: 'Tobacco smoke.'}},
    rs1800779: {AG: {encourage: 'Aerobic activity, vegetables, and regular blood pressure checks.', avoid: 'Tobacco smoke.'}},
    rs4880: {CT: {encourage: 'Regular exercise, fruits, vegetables and adequate sleep.', avoid: 'Tobacco smoke and chronic sleep deprivation.'}},
    rs1800566: {CT: {encourage: 'A varied diet with colorful vegetables and regular physical activity.', avoid: 'Tobacco smoke and unnecessary benzene exposure.'}},
    rs5751901: {CT: {encourage: 'Maintain a healthy weight and discuss elevated GGT with a clinician.', avoid: 'Heavy alcohol use and tobacco smoke.'}},
    rs1135840: {CG: {encourage: 'Share clinical pharmacogenetic results with a clinician or pharmacist if medication questions arise.', avoid: 'Changing a medication dose from this SNP alone.'}},
    rs1057910: {AC: {encourage: 'If prescribed warfarin or an NSAID, share a validated pharmacogenetic report with the prescriber.', avoid: 'Changing a medication dose from a single marker.'}},
    rs56164415: {AG: {encourage: 'Regular physical activity and consistent sleep.'}},
    rs11030101: {AT: {encourage: 'Regular physical activity and food sources of omega-3 fats.'}},
};

const studyInterpretations = {
    rs489693: {
        name: 'Marker near MC4R',
        alleles: ['AA', 'AC', 'CC'],
        effect: 'A marker near MC4R studied for weight gain and metabolic changes during treatment with certain second-generation antipsychotics.',
        genotypes: {
            AA: 'In the studies, the AA group gained more weight than the combined AC/CC group. One study also reported larger increases in triglycerides and insulin.',
            AC: 'One A allele. The main study grouped AC with CC, so it did not establish an intermediate effect for AC.',
            CC: 'No A copies at this marker. CC was in the comparison group and weight gain still occurred in that group.',
        },
        encourage: 'Discuss medication-related weight or metabolic changes with the prescriber.',
        avoid: 'Choosing or changing a medication based on this marker alone.',
    },
    rs1558902: {
        alleles: ['AA', 'AT', 'TT'],
        effect: 'FTO marker studied in the POUNDS LOST trial for interactions between protein intake and changes in body composition.',
        genotypes: {
            AA: 'Two A copies. In one trial the A allele was associated with greater weight loss on the higher-protein arm.',
            AT: 'One A copy. The trial evaluated an allele effect and did not establish a personal protein target for AT.',
            TT: 'No A copies at this marker. This result does not establish a preferred protein intake.',
        },
    },
    rs1801198: {
        genotypes: {
            CC: 'Pro/Pro in the historical 776C/G notation.',
            CG: 'Pro/Arg in the historical notation. One Arg259 copy.',
            GG: 'Arg/Arg in the historical notation. Lower holotranscobalamin has been reported in GG groups compared with CC groups.',
        },
        guidanceByResult: {
            GG: {
                encourage: 'Meet B12 needs with fish, eggs, dairy or B12-fortified foods. Discuss B12 testing if intake is low or you have symptoms or a deficiency risk.',
                avoid: 'Choosing a high-dose B12 supplement or a particular B12 form from this genotype alone.',
            },
        },
    },
    rs9606756: {
        name: 'Ile23Val', alleles: ['AA', 'AG', 'GG'],
        effect: 'Coding variant in the protein that transports B12. Research on B12 levels is mixed.',
        genotypes: {AA: 'Ile/Ile.', AG: 'Ile/Val. One Val23 copy.', GG: 'Val/Val. Two Val23 copies at this position do not establish impaired B12 transport or deficiency.'},
        guidanceByResult: {
            AG: {encourage: 'Get adequate B12 and discuss testing if there are symptoms or risk factors for deficiency.'},
            GG: {encourage: 'Get adequate B12 from fish, eggs, dairy or fortified foods. Discuss testing if you have a deficiency risk.', avoid: 'Treating this call as proof of B12 deficiency.'},
        },
    },
    rs1801282: {
        genotypes: {
            CC: 'Pro/Pro in the coding convention. No Ala12 allele at this position.',
            CG: 'Pro/Ala. One copy of Ala12, which has shown reduced transcriptional activity in experimental studies.',
            GG: 'Ala/Ala. Ala12 has shown lower transcriptional activity and has been associated with modestly lower type 2 diabetes risk in some populations.',
        },
        encourage: 'Choose eating patterns using measured glucose, lipids, and your nutrition goals.',
        avoid: 'Using this SNP to choose a high-fat diet or predict a response to a diabetes medication.',
    },
    rs16147: {
        alleles: ['CC', 'CT', 'TT'],
        effect: 'A promoter marker in NPY. A post hoc POUNDS LOST analysis reported genotype-by-diet differences in abdominal fat and waist circumference.',
        avoid: 'Choosing a high-fat diet solely from the NPY result.',
    },
    rs1440581: {
        effect: 'A marker near PPM1K studied for diet interactions with weight loss and insulin resistance in the POUNDS LOST trial.',
    },
    rs10830963: {
        alleles: ['CC', 'CG', 'GG'],
        effect: 'The G allele was associated with higher fasting glucose and reduced early insulin secretion in population studies.',
        genotypes: {CC: 'No G allele at this marker.', CG: 'One glucose-associated G allele.', GG: 'Two glucose-associated G alleles.'},
        encourage: 'Use measured glucose and routine screening guidance to assess blood sugar.',
        avoid: 'Choosing a diet or melatonin dose from this marker.',
    },
    rs4988235: {
        name: 'Lactase persistence (−13910 C/T)',
        aliases: ['LCT rs4988235', 'lactase persistence'],
        alleles: ['CC', 'CT', 'TT'],
        effect: 'A regulatory marker within MCM6 that influences LCT expression. Its predictive value varies by ancestry.',
        genotypes: {
            CC: 'Associated with adult lactase nonpersistence in populations where this marker is informative. Symptoms vary.',
            CT: 'One T allele associated with lactase persistence in populations where this marker is informative.',
            TT: 'Two T alleles associated with lactase persistence in populations where this marker is informative.',
        },
        guidanceByResult: {CC: {encourage: 'If lactose causes symptoms, consider lactose-free dairy or other tolerated sources of calcium and vitamin D.'}},
    },
    rs662799: {
        name: '−1131 T>C', alleles: ['TT', 'CT', 'CC'],
        effect: 'The C allele in the −1131 T>C notation has been associated with higher fasting triglycerides in population studies.',
        genotypes: {TT: 'No C allele in the −1131 notation.', CT: 'One C allele.', CC: 'Two C alleles.'},
        encourage: 'Use a lipid panel to assess your actual triglycerides.',
    },
    rs1815739: {
        name: 'Arg577Ter', alleles: ['CC', 'CT', 'TT'],
        effect: 'The T allele introduces the R577X stop in alpha-actinin-3.',
        genotypes: {CC: 'Two Arg577 alleles.', CT: 'One copy of the R577X stop allele.', TT: 'Two copies of the stop allele. Alpha-actinin-3 is absent, with overlapping athletic performance across genotypes.'},
        encourage: 'Choose training based on your goals and actual training response.',
    },
    rs601338: {
        name: 'Trp154Ter', alleles: ['AA', 'AG', 'GG'],
        effect: 'This FUT2 stop variant is a common determinant of nonsecretor status in several populations. Studies link it with differences in total serum B12.',
        genotypes: {AA: 'Two copies of this nonsecretor allele. Higher total serum B12 in some studies does not establish better cellular B12 status.', AG: 'One stop allele. Other FUT2 variants can affect secretor status.', GG: 'No stop allele at this position. Other FUT2 variants can affect secretor status.'},
    },
    rs1229984: {
        name: 'Arg48His', alleles: ['AA', 'AG', 'GG'],
        effect: 'His48 can speed the conversion of ethanol to acetaldehyde. Alcohol reactions also depend on acetaldehyde clearance.',
        genotypes: {AA: 'His/His in coding notation.', AG: 'Arg/His. One His48 copy.', GG: 'Arg/Arg. No His48 allele.'},
        avoid: 'Using a genetic result to assume alcohol is safe or to ignore flushing or other symptoms.',
    },
    rs1057910: {
        alleles: ['AA', 'AC', 'CC'],
        effect: 'The C allele in coding notation is a defining marker of CYP2C9*3, a decreased-function allele. A full clinical result is needed for medication decisions.',
    },
    rs12248560: {
        alleles: ['CC', 'CT', 'TT'],
        effect: 'The promoter T allele tags CYP2C19*17, but a single marker cannot resolve the full CYP2C19 diplotype or phenotype.',
    },
    rs1135840: {
        alleles: ['CC', 'CG', 'GG'],
        effect: 'This marker occurs on multiple CYP2D6 haplotypes. Copy number and other variants are needed to interpret metabolism of specific medicines.',
    },
    rs1650697: {
        alleles: ['AA', 'AG', 'GG'],
        effect: 'DHFR marker studied in folate metabolism. The association does not establish how well a person processes folic acid.',
    },
    rs1800779: {
        alleles: ['AA', 'AG', 'GG'],
        effect: 'NOS3 regulatory marker studied in vascular function. It does not measure nitric oxide production or predict blood pressure.',
    },
    rs4880: {
        name: 'Val16Ala', alleles: ['CC', 'CT', 'TT'],
        effect: 'Coding variant in a mitochondrial antioxidant enzyme. It is studied for effects on mitochondrial targeting, but does not determine antioxidant or manganese needs.',
    },
    rs1800566: {
        name: 'Pro187Ser', alleles: ['CC', 'CT', 'TT'],
        effect: 'The T allele in coding notation changes Pro187 to Ser. Functional studies have reported reduced stability and activity of NQO1.',
        genotypes: {
            CC: 'Pro/Pro at this position.',
            CT: 'Pro/Ser. One copy of the reduced-function Ser187 allele.',
            TT: 'Ser/Ser. Two copies of the reduced-function allele.',
        },
    },
    rs6547741: {alleles: ['GG', 'AG', 'AA'], effect: 'Intronic GPN1 marker discussed in association research on oral and pharyngeal cancer. A result cannot establish individual risk.'},
    rs8181047: {alleles: ['AA', 'AG', 'GG'], effect: 'Noncoding marker in CDKN2B-AS1 discussed in glaucoma and oral cancer association research. A result cannot establish individual risk.'},
    rs10462706: {effect: 'Noncoding CLPTM1L marker discussed in association research on oral and pharyngeal cancer.'},
};

const studyRegisteredVariants = new Map(Object.values(geneKnowledge).flatMap(record =>
    record.variants.filter(variant => variant.rsid).map(variant => [variant.rsid, variant])));
const nearbyStudyGenes = {rs489693: 'MC4R'};

for (const [rsid, genes, pair, topics, expected] of studyVariantCatalog) {
    let variant = studyRegisteredVariants.get(rsid);
    if (!variant) {
        const gene = nearbyStudyGenes[rsid] ?? (genes.length === 1 ? genes[0] : 'Study markers');
        const geneEntry = geneKnowledge[gene] ??= {
            function: studyGeneFunctions[gene] ?? studyRegistryFunctions[gene] ?? (gene === 'Study markers'
                ? 'The source includes this marker. Its gene assignment may be shared or unresolved.'
                : `This marker is annotated to ${gene} in dbSNP.`),
            variants: [],
        };
        variant = {
            rsid,
            effect: 'This marker appears in the study notes. No reviewed genotype-specific interpretation is available here.',
            ...(genes.length > 1 && {aliases: genes.map(symbol => `${symbol} ${rsid}`)}),
        };
        geneEntry.variants.push(variant);
        studyRegisteredVariants.set(rsid, variant);
    }
    if (pair.length === 2 && !variant.alleles && !variant.genotypes && !variant.referenceAllele) {
        const [a, b] = pair;
        variant.alleles = [a + a, a + b, b + b];
    }
    variant.studyContext = `Study topics: ${topics.join(', ')}.`;
    if (expected) variant.reportComparison = expected;
}

for (const [rsid, interpretation] of Object.entries(studyInterpretations)) {
    const variant = studyRegisteredVariants.get(rsid);
    if (variant) Object.assign(variant, interpretation);
}
for (const [rsid, calls] of Object.entries(studyGuidance)) {
    const variant = studyRegisteredVariants.get(rsid);
    if (!variant) continue;
    variant.guidanceByResult ??= {};
    for (const [call, guidance] of Object.entries(calls)) {
        variant.guidanceByResult[call] = {...variant.guidanceByResult[call], ...guidance};
    }
}
