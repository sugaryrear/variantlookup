'use strict';

const folateFoods = 'Leafy greens, beans, fortified grains';
const b12Foods = 'Fish, eggs, dairy or B12-fortified foods';
const boneFoods = 'Calcium-rich foods, fatty fish, vitamin D–fortified foods';
const antioxidantFoods = 'Fruits, vegetables';
const folicAcid = 'Standard folic acid guidance if pregnancy is possible';

const geneKnowledge = {
    COMT: {
        function: 'Uses SAM to metabolize catecholamines and catechol estrogens. COMT and MAO contribute to dopamine breakdown to homovanillic acid (HVA).',
        notes: [
            'COMT converts norepinephrine to normetanephrine and epinephrine to metanephrine. Further metabolism can yield vanillylmandelic acid (VMA).',
            'Plasma free or urinary fractionated metanephrines are the usual initial biochemical tests for pheochromocytoma and paraganglioma. VMA and HVA are downstream metabolites.',
        ],
        variants: [
            {
                name: 'Val158Met', rsid: 'rs4680', aliases: ['COMT V158M', 'V158M'],
                referenceAllele: 'G', variantAllele: 'A',
                effect: 'Changes COMT activity. Caffeine blocks adenosine receptors and is cleared mainly by CYP1A2. This COMT marker alone cannot predict caffeine jitters, a crash, or sensitivity to THC, sugar or methyl donors.',
                genotypes: {
                    GG: 'Val/Val · Higher activity',
                    AG: 'Val/Met · Intermediate activity',
                    AA: 'Met/Met · Lower activity',
                },
                avoidFoods: 'Excess caffeine if it worsens sleep or anxiety',
                guidanceByResult: {
                    AG: {
                        encourageFoods: 'Balanced protein intake and magnesium-rich foods.',
                        avoidFoods: 'Excessive stimulants (large caffeine doses) if they worsen anxiety or insomnia.',
                        avoidSupplements: 'Don’t assume methylfolate intolerance solely from this SNP.',
                    },
                },
                anecdotes: {
                    label: 'Slow-COMT discussion · rsID and allele letters unconfirmed',
                    calls: ['AA'],
                    encourageSupplements: 'Hydroxocobalamin (10), folinic acid (10), adenosylcobalamin (4), magnesium (3), vitamin C (3), beef liver supplements (2), niacinamide (1)',
                    avoidSupplements: 'Methylated B-vitamin formulas (5), folic acid (2), methylfolate (1), cyanocobalamin (1), pyridoxine HCl (1)',
                    encourageFoods: 'Asparagus soup (1), green smoothies (1), whole foods and lower-glycemic vegetables (1), liver or organ meats (1)',
                    avoidFoods: 'Processed foods (2), folic-acid-fortified foods (2), spinach in smoothies (1)',
                    outcome: 'Reactions to methylated formulas varied. Standard folic acid guidance still applies.',
                },
                reports: [
                    {
                        calls: ['AA'], requiresSelection: true,
                        label: 'Reports discussing Met/Met',
                        outcome: 'Some reported better sleep or feeling calmer with magnesium glycinate or a non-methylated B complex. Other items discussed included adenosyl-B12, phosphatidylcholine, NAC, melatonin, less caffeine or alcohol, and regular sleep. Experiences with methyl donors varied. These reports do not establish a dose or a reason to exclude fortified foods, gluten or dairy.',
                    },
                    {
                        calls: ['AG'], requiresSelection: true,
                        label: 'Report discussing Val/Met',
                        outcome: 'The notes describe feeling “wired but tired” with some methylated supplements. Symptoms alone cannot establish that rs4680 caused the reaction.',
                    },
                    {
                        calls: ['GG'], requiresSelection: true,
                        label: 'Proposals in the Val/Val notes',
                        outcome: 'The notes discuss methylated B vitamins, caffeine, tyrosine and plant extracts in relation to focus. The Val/Val result does not establish tolerance or a supplement requirement.',
                    },
                ],
            },
            {name: 'H62H', rsid: 'rs4633', effect: 'Synonymous marker studied with other COMT variants.', alleles: ['CC', 'CT', 'TT']},
            {name: 'L136L', rsid: 'rs4818', effect: 'Synonymous marker studied in COMT haplotypes.', alleles: ['GG', 'CG', 'CC']},
            {rsid: 'rs6269', effect: 'Regulatory marker studied in COMT haplotypes.', alleles: ['GG', 'AG', 'AA']},
            {rsid: 'rs6267', effect: 'No standalone activity or nutrition conclusion.', alleles: ['GG', 'GT', 'TT']},
            {rsid: 'rs165599', effect: 'Studied for effects on gene expression. Clinical impact is unclear.', alleles: ['AA', 'AG', 'GG']},
            {rsid: 'rs165774', effect: 'Regulatory marker. Clinical impact is unclear.', alleles: ['GG', 'AG', 'AA']},
        ],
    },
    VDR: {
        function: 'Responds to active vitamin D and regulates genes involved in calcium balance.',
        nutrition: {encourageFoods: boneFoods, avoidSupplements: 'High-dose vitamin D from a genotype alone'},
        variants: [
            {
                name: 'FokI', rsid: 'rs2228570', aliases: ['Fok', 'VDR Fok', 'VDK Fok', 'VDK FokI'],
                effect: 'Changes receptor length. The C/T coding convention is shown here.',
                genotypes: {CC: 'Two shorter-form alleles', CT: 'One shorter-form and one longer-form allele', TT: 'Two longer-form alleles'},
                anecdotes: {
                    label: 'Unverified proposals',
                    outcome: 'Vitamin K, chromium and carbohydrate restriction have been proposed. A FokI-specific benefit is unproven.',
                },
            },
            {
                name: 'TaqI', rsid: 'rs731236', aliases: ['Taq', 'VDR Taq'],
                genotypes: {TT: 'Two T alleles in the T/C convention', CT: 'One T and one C allele', CC: 'Two C alleles in the T/C convention'},
                referenceAllele: 'T', variantAllele: 'C',
                effect: 'Synonymous marker. Effects on dopamine or methyl-donor tolerance are unproven.',
                anecdotes: {
                    label: 'Unverified proposal',
                    outcome: 'A COMT–TaqI combination has been proposed to predict tolerance of methyl donors or dopamine precursors.',
                },
                reports: [{
                    calls: ['CT', '+/-'], requiresSelection: true,
                    label: 'TaqI heterozygote discussion',
                    outcome: 'The notes discuss methyl-donor sensitivity when TaqI and COMT variants occur together. This combination does not establish dopamine levels or predict a supplement response.',
                }],
            },
            {
                name: 'BsmI', rsid: 'rs1544410', aliases: ['Bsm', 'VDR Bsm'],
                effect: 'Noncoding receptor marker. It does not measure vitamin D production or establish vitamin D status.',
                alleles: ['AA', 'AG', 'GG'],
                reports: [{
                    label: 'Reported experience with VDR BsmI',
                    outcome: 'The notes discuss low measured vitamin D and suggestions involving vitamin D3, K2 and magnesium. The report does not establish a BsmI-specific dose. Measured vitamin D and other clinical factors guide supplementation.',
                }],
            },
            {name: 'ApaI', rsid: 'rs7975232', aliases: ['Apa', 'VDR Apa'], alleles: ['GG', 'GT', 'TT'], effect: 'Noncoding marker. No established diet or supplement change.'},
        ],
    },
    MTHFR: {
        function: 'Makes 5-MTHF, the folate form used to recycle homocysteine.',
        notes: [
            'MTHFR converts 5,10-methylene-THF to 5-MTHF. 5-MTHF supplies the methyl group for the B12-dependent methionine synthase reaction. SAM can inhibit MTHFR as feedback.',
            'Other folate forms supply one-carbon groups for thymidylate and purine synthesis. Folate or B12 deficiency can impair DNA synthesis and cause megaloblastic anemia.',
        ],
        nutrition: {encourageFoods: folateFoods, encourageSupplements: folicAcid},
        variants: [
            {
                name: 'C677T', rsid: 'rs1801133',
                referenceAllele: 'C', variantAllele: 'T', flagsCountVariant: true,
                effect: 'The T allele makes the enzyme more heat-sensitive. Lower activity can affect folate and homocysteine levels, especially when folate intake is low.',
                genotypes: {
                    CC: 'Higher-activity comparison group',
                    CT: 'Typically intermediate enzyme activity',
                    TT: 'Lower activity. Homocysteine may be higher, especially with low folate.',
                },
                guidanceByResult: {
                    TT: {
                        encourageFoods: 'Include folate-rich foods regularly, such as leafy greens, beans and fortified grains.',
                    },
                },
                anecdotes: {
                    label: 'Self-reported C677T +/+ with COMT +/−',
                    calls: ['TT'], requiresSelection: true,
                    encourageSupplements: 'Hydroxocobalamin (1), folinic acid (1), riboflavin (1), TMG (1)',
                    avoidSupplements: 'Methyl-B12 (1)',
                    outcome: 'One person reported less anxiety on this combination. The COMT SNP was unspecified.',
                },
                reports: [
                    {
                        calls: ['TT'], requiresSelection: true,
                        label: 'Individual report from a C677T TT discussion',
                        outcome: 'One person reported homocysteine falling from 13.3 to 5.66 μmol/L after several dietary changes, including legumes, whole grains, seeds and sunflower lecithin. The report cannot identify which change drove the result.',
                        encourageFoods: 'Reported foods: legumes, whole grains, nuts and seeds',
                        encourageSupplements: 'Reported addition: sunflower lecithin',
                    },
                    {
                        calls: ['CT'], requiresSelection: true,
                        label: 'Individual report discussing C677T CT',
                        outcome: 'One person described symptoms after enriched foods. A common MTHFR variant does not make folic acid unusable, and standard folic acid guidance still applies.',
                    },
                ],
            },
            {
                name: 'A1298C', rsid: 'rs1801131',
                referenceAllele: 'A', variantAllele: 'C', flagsCountVariant: true, oppositeHeterozygote: 'TG',
                effect: 'May reduce enzyme activity in lab assays. Effects on whole-body folate processing are uncertain.',
                genotypes: {
                    AA: 'Two reference A alleles in the coding convention.',
                    AC: 'One C allele in the coding convention. A1298C generally has a smaller effect in enzyme assays than C677T, and a single copy does not establish abnormal folate status.',
                    CC: 'Two copies of the C variant allele. This does not establish low folate.',
                },
            },
        ],
    },
    MTRR: {
        function: 'Reactivates the B12-dependent enzyme methionine synthase.',
        notes: [
            'MTRR helps restore the active cobalamin cofactor on methionine synthase. In some populations A66G has been associated with differences in homocysteine, with results varying by study and nutrient status.',
            'B12, methylmalonic acid, folate and homocysteine can help assess nutrient status in clinical context. A66G alone cannot determine the dose or form of B12 someone needs.',
        ],
        variants: [{
            name: 'A66G', rsid: 'rs1801394',
            referenceAllele: 'A', variantAllele: 'G',
            effect: 'Ile22Met can affect methionine synthase reactivation in lab assays. Combining common MTRR, CBS, GCH1 and DHFR results cannot establish methylation capacity, BH₄ status or higher nutrient needs.',
            flag: 'Labs can assign this flag to different allele letters. Check the report legend.',
            genotypes: {
                AA: 'Two A alleles. Homocysteine effects are uncertain.',
                AG: 'One G allele. Clinical impact is uncertain.',
                GG: 'Two G alleles (Met/Met in the A66G coding convention). Laboratory assays have reported less efficient methionine synthase reactivation. GG does not establish B12 deficiency.',
            },
            encourageFoods: `${b12Foods}, leafy greens and beans`,
            avoidSupplements: 'High-dose B12, folate or choline from a flag alone',
            guidanceByResult: {
                GG: {
                    encourageFoods: `Maintain good B12 and folate intake. ${b12Foods}, plus leafy greens and beans.`,
                    avoidSupplements: 'Changing the form or dose of B12 based on GG alone.',
                },
                '+/+': {
                    avoidSupplements: 'Choosing a B12 form or dose from a +/+ flag without checking the lab’s allele key.',
                },
            },
            anecdotes: {
                label: 'Unverified proposal for +/+',
                calls: ['+/+'],
                outcome: 'Extra B12, folate and choline have been proposed. The flag does not establish higher nutrient requirements.',
            },
            reports: [{
                calls: ['GG'], requiresSelection: true,
                label: 'Proposed B12 strategy in the notes',
                outcome: 'Hydroxocobalamin and adenosylcobalamin were proposed for people who report difficulty with methyl-B12. This genotype does not establish that one form is preferable.',
            }],
        }],
    },
    MTR: {
        function: 'Uses B12 to transfer a methyl group from 5-MTHF to homocysteine, producing methionine and regenerating THF.',
        notes: [
            'B12 deficiency can slow methionine synthase and trap folate as 5-MTHF, reducing the folate available for DNA synthesis.',
            'Methionine and ATP form SAM. After donating a methyl group, SAM becomes SAH, which AHCY can hydrolyze to homocysteine and adenosine.',
        ],
        variants: [{
            name: 'A2756G', rsid: 'rs1805087', alleles: ['AA', 'AG', 'GG'],
            referenceAllele: 'A', variantAllele: 'G',
            effect: 'Coding change. Individual enzyme activity cannot be inferred from this marker.',
            encourageFoods: b12Foods,
        }],
    },
    CBS: {
        function: 'Uses a vitamin B6 cofactor to combine homocysteine and serine into cystathionine, a precursor of cysteine.',
        variants: [
            {
                name: 'C699T', rsid: 'rs234706', aliases: ['C669T', 'CBS C669T'],
                referenceAllele: 'C', variantAllele: 'T', alleles: ['CC', 'CT', 'TT'],
                effect: 'Does not establish high CBS activity, high ammonia or sulfur intolerance.',
                reports: [{
                    calls: ['+/-'], requiresSelection: true,
                    label: 'Reported C699T +/− discussion',
                    outcome: 'Faster homocysteine clearance was proposed. The report flag cannot establish enzyme speed, ammonia or sulfite levels.',
                }],
            },
            {
                name: 'A360A', rsid: 'rs1801181', aliases: ['C1080T'],
                effect: 'Synonymous change. The common A360A marker does not establish faster CBS activity, excess ammonia or a need for sulfur restriction.',
                referenceAllele: 'C', variantAllele: 'T',
                genotypes: {CC: 'Two C alleles in coding notation', CT: 'One C allele and one T allele in coding notation', TT: 'Two T alleles in coding notation, corresponding to genomic forward-strand AA'},
                reports: [{
                    calls: ['TT', '+/+'], requiresSelection: true,
                    label: 'Proposed low-sulfur strategy in the notes',
                    outcome: 'The notes discuss avoiding NAC, glutathione, MSM and sulfur-rich foods and adding molybdenum. The common A360A marker has not been shown to require that protocol.',
                }],
            },
        ],
    },
    BHMT: {
        function: 'Uses betaine to convert homocysteine to methionine.',
        notes: ['The liver can oxidize choline to betaine via betaine aldehyde. BHMT then makes methionine and dimethylglycine, providing a route alongside B12-dependent methionine synthase.'],
        variants: [{
            name: 'R239Q', rsid: 'rs3733890',
            alleles: ['GG', 'AG', 'AA'],
            effect: 'Changes one amino acid. Impacts on individual homocysteine levels are uncertain.',
            encourageFoods: 'Eggs, beets',
            avoidSupplements: 'High-dose betaine (TMG) from this marker alone',
        }, {
            name: 'BHMT-08', rsid: 'rs651852', aliases: ['BHMT 08', 'BHMT-8'],
            effect: 'Common marker reported as C/T. A consistent effect on glycine levels or a need for supplements has not been established.',
            alleles: ['CC', 'CT', 'TT'],
        }],
    },
    SHMT1: {
        function: 'Uses B6 to transfer a one-carbon group from serine to THF, forming glycine and 5,10-methylene-THF.',
        variants: [{
            name: 'L474F', rsid: 'rs1979277', aliases: ['SHMT', 'SHMT C1420T', 'SHMT1 C1420T', 'C1420T'],
            referenceAllele: 'C', variantAllele: 'T',
            effect: 'Studied for effects on movement into the cell nucleus. Folate status cannot be inferred.',
            encourageFoods: 'Leafy greens, beans, B6-rich foods',
            avoidSupplements: 'High-dose B6 from this marker alone',
        }],
    },
    MAOA: {
        function: 'Uses FAD to metabolize monoamines such as serotonin, norepinephrine and epinephrine. Dopamine is a substrate of both MAO-A and MAO-B.',
        notes: ['MAO oxidatively deaminates monoamines. Its products are processed by other enzymes in pathways that yield metabolites such as VMA and HVA. MAO inhibitors are a class of antidepressants.'],
        variants: [{
            name: 'R297R', rsid: 'rs6323', aliases: ['MAO A', 'MAO-A R297R', 'MAO A R297R'],
            referenceAllele: 'G', variantAllele: 'T', alleles: ['G', 'T', 'GG', 'GT', 'TT'],
            effect: 'Synonymous X-linked marker. A +/+ flag does not establish slower MAO-A activity or predict SSRI tolerance. Smoking has been associated with reduced MAO activity in brain imaging studies.',
            avoidSupplements: '5-HTP or St. John’s wort with serotonergic medication unless cleared by a clinician',
            anecdotes: {
                label: 'Unverified proposals',
                outcome: 'Tryptophan restriction and mood supplements have been proposed. No genotype-specific food restriction is established.',
            },
        }],
    },
    NOS3: {
        function: 'Produces nitric oxide to help regulate blood vessel tone.',
        variants: [{
            name: 'Glu298Asp', rsid: 'rs1799983', aliases: ['NOS', 'NOS D298E', 'NOS3 G894T', 'NOS3 E298D', 'D298E', 'E298D', 'G894T'],
            effect: 'Also called G894T. Cardiovascular associations are modest and vary across populations.',
            avoidSupplements: 'High-dose folate or BH₄ from this marker alone',
        }],
    },
    ACE: {
        function: 'Converts angiotensin I to angiotensin II and helps regulate blood pressure.',
        variants: [{
            name: 'I/D', rsid: 'rs4340', aliases: ['ACE del16', 'ACE insertion deletion', 'ACE intron 16'],
            effect: 'Intron 16 insertion/deletion. Blood pressure measurements guide care.',
            genotypes: {II: 'Two insertion alleles', ID: 'One insertion and one deletion', DD: 'Two deletions. Higher average ACE levels have been reported.'},
        }],
    },
    AHCY: {
        function: 'Hydrolyzes S-adenosylhomocysteine (SAH) into homocysteine and adenosine.',
        variants: [{aliases: ['SAH hydrolase'], effect: 'An exact variant is needed. A gene flag cannot diagnose rare AHCY deficiency.'}],
    },
    MTHFD1: {
        function: 'Supplies one-carbon units for folate metabolism and DNA synthesis.',
        notes: ['MTHFD1 interconverts cytosolic one-carbon folate forms. 10-formyl-THF supports purine synthesis, while 5,10-methylene-THF supplies the carbon for thymidylate synthesis.'],
        variants: [{
            name: 'R653Q', rsid: 'rs2236225', aliases: ['G1958A'],
            effect: 'Coding change studied in folate metabolism and susceptibility to low choline intake. This marker does not establish an individual choline or folate requirement.',
            alleles: ['GG', 'AG', 'AA'],
            encourageFoods: folateFoods,
            encourageSupplements: folicAcid,
        }],
    },
    MTHFS: {
        function: 'Converts 5-formyl-THF (folinic acid) to 5,10-methenyl-THF.',
        variants: [{
            rsid: 'rs6495446', alleles: ['CC', 'CT', 'TT'],
            effect: 'Intronic marker. A CT result does not establish reduced MTHFS activity, folinic-acid accumulation or a need to avoid folinic acid.',
        }],
    },
    ACAT: {
        function: 'ACAT can refer to different enzymes involved in lipid or energy metabolism.',
        variants: [{effect: 'Check the official gene symbol and rsID. This label cannot establish a B12 deficiency.'}],
    },
    GAD1: {
        function: 'Encodes GAD67, which uses the active form of vitamin B6 to convert glutamate into GABA.',
        variants: [
            {
                aliases: ['GAD'],
                effect: 'Glycine inhibits signaling at glycine receptors and acts as a co-agonist at NMDA receptors. The effect of supplemental glycine cannot be predicted from a GAD1 gene label.',
                encourageFoods: 'B6: salmon, poultry, bananas. Magnesium: pumpkin seeds, almonds, spinach.',
            },
            {
                name: 'c.87C>G', aliases: ['p.Tyr29Ter', 'Tyr29*'],
                effect: 'Rare early stop variant that disrupts GAD67. Two disease-causing GAD1 copies can cause an early-onset developmental and epileptic disorder.',
            },
            {
                rsid: 'rs2241165', alleles: ['CC', 'CT', 'TT'],
                effect: 'A common research marker. CC does not directly measure GABA production or establish low GABA.',
            },
            {
                rsid: 'rs3791870', alleles: ['AA', 'AC', 'AG', 'CC', 'CG', 'GG'],
                effect: 'Intronic marker. AA does not establish reduced enzyme activity, high glutamate or a reason to avoid glycine or betaine.',
            },
        ],
    },
    CYP1A2: {
        function: 'Metabolizes caffeine and some medicines in the liver.',
        variants: [
            {
                rsid: 'rs762551', aliases: ['-163C>A'],
                effect: 'Can affect how strongly exposures such as tobacco smoke induce the enzyme. Caffeine clearance also depends on medications and other exposures.',
                genotypes: {
                    AA: 'Higher inducibility reported in some exposure groups',
                    AC: 'One A allele. Caffeine clearance varies.',
                    CC: 'Two C alleles. Individual caffeine clearance is unknown.',
                },
                avoidFoods: 'Excess caffeine if it worsens sleep or jitters',
            },
            {rsid: 'rs12720461', effect: 'Regulatory marker. Individual caffeine clearance and medication response are uncertain.'},
        ],
    },
    SLC19A1: {
        function: 'Transports reduced folates into cells.',
        variants: [{
            name: 'G80A', rsid: 'rs1051266', aliases: ['R27H', 'RFC1 G80A', 'reduced folate carrier'],
            effect: 'Coding change studied for folate transport and blood folate levels.',
            genotypes: {
                GG: 'Two G alleles',
                AG: 'One A allele. Folate status is uncertain.',
                AA: 'Two A alleles. No established change in nutrient requirements.',
            },
            encourageFoods: folateFoods,
            encourageSupplements: folicAcid,
        }],
    },
    HNMT: {
        function: 'Helps inactivate histamine inside cells.',
        variants: [{aliases: ['histamine N-methyltransferase'], effect: 'A gene label cannot establish histamine intolerance or justify a restrictive diet.'}],
    },
    SHMT2: {
        function: 'Makes glycine and a folate intermediate from serine in mitochondria.',
        variants: [{aliases: ['mitochondrial serine hydroxymethyltransferase'], effect: 'An exact variant is needed for interpretation.'}],
    },
    ACAT1: {
        function: 'Helps metabolize isoleucine and ketone bodies in mitochondria.',
        variants: [
            {effect: 'Two disease-causing ACAT1 copies can cause beta-ketothiolase deficiency, which can present with episodes of ketoacidosis.'},
            {
                name: 'c.1006-1G>C', aliases: ['ACAT1 c.1006-1G>C', 'VCV000429749'],
                effect: 'Rare pathogenic splice-site variant. Disrupts RNA splicing. One copy generally indicates carrier status. Two disease-causing copies can cause beta-ketothiolase deficiency.',
            },
        ],
    },
    ACAT2: {
        function: 'Participates in acetyl-CoA metabolism. The same name has also been used for SOAT2, a different enzyme.',
        variants: [{effect: 'Confirm the gene symbol and rsID. Common markers do not establish B12 deficiency.'}],
    },
    SOD2: {
        function: 'Converts superoxide into hydrogen peroxide in mitochondria.',
        nutrition: {encourageFoods: antioxidantFoods},
        variants: [
            {name: 'Val16Ala', rsid: 'rs4880', aliases: ['A16V', 'Ala16Val'], effect: 'Changes a mitochondrial targeting sequence. Individual antioxidant capacity is uncertain.'},
            {rsid: 'rs5746136', effect: 'Clinical impact is unclear.'},
            {rsid: 'rs2758331', effect: 'Clinical impact is unclear.'},
        ],
    },
    CAT: {
        function: 'Converts hydrogen peroxide into water and oxygen.',
        nutrition: {encourageFoods: antioxidantFoods},
        variants: [
            {rsid: 'rs769217', effect: 'Individual catalase activity cannot be inferred from this marker.'},
            {rsid: 'rs1001179', effect: 'Promoter marker. Individual catalase activity is uncertain.'},
        ],
    },
    GPX1: {
        function: 'Uses glutathione to help reduce peroxides.',
        variants: [{
            name: 'Pro198Leu', rsid: 'rs1050450', aliases: ['GPX'],
            effect: 'Studied for enzyme activity differences. Does not establish selenium needs or cancer risk.',
            encourageFoods: antioxidantFoods,
        }],
    },
    PON1: {
        function: 'An HDL-associated enzyme that breaks down several compounds.',
        variants: [{
            name: 'Q192R', rsid: 'rs662',
            effect: 'Changes enzyme activity in lab assays, depending on the compound tested.',
            encourageFoods: antioxidantFoods,
        }],
    },
    BDNF: {
        function: 'Supports neuron survival, synaptic plasticity and learning.',
        variants: [{
            name: 'Val66Met', rsid: 'rs6265',
            effect: 'The Met form alters intracellular trafficking and reduces activity-dependent BDNF release in experimental studies. Memory associations vary.',
            genotypes: {GG: 'Val/Val', AG: 'Val/Met · One Met allele', AA: 'Met/Met · Two Met alleles'},
        }],
    },
    APOE: {
        function: 'Transports lipids, including cholesterol in the brain. The ε4 form is associated with a higher chance of late-onset Alzheimer’s disease.',
        variants: [
            {
                rsid: 'rs429358',
                effect: 'Read with rs7412 on the same chromosome. The common haplotypes, in rs429358/rs7412 order, are ε2 T–T, ε3 T–C and ε4 C–C.',
                genotypes: {
                    TT: 'Two T alleles here. Check rs7412 to distinguish common ε2 and ε3 copies.',
                    CT: 'One C allele here. The second marker is needed to identify the APOE type.',
                    CC: 'Two C alleles here. Confirm rs7412 before assigning ε4/ε4.',
                },
            },
            {
                rsid: 'rs7412',
                effect: 'Helps distinguish ε2 from ε3 and ε4. APOE type requires both markers. An ε4 result cannot diagnose Alzheimer’s disease.',
                genotypes: {
                    CC: 'Two C alleles here. Read with rs429358 to distinguish common ε3 and ε4 copies.',
                    CT: 'One T allele here. Check rs429358 and which alleles are paired on each chromosome.',
                    TT: 'Two T alleles here. Confirm rs429358 before assigning ε2/ε2.',
                },
            },
        ],
    },
    ANKK1: {
        function: 'Encodes a kinase in the genomic region near the dopamine D₂ receptor gene DRD2.',
        variants: [{
            name: 'Taq1A', rsid: 'rs1800497', aliases: ['DRD2', 'DRD2 Taq1A', 'DRD2 rs1800497', 'DRD2 / ANKK1'],
            effect: 'The A1 (T) allele has been associated with lower striatal D₂ receptor availability in some imaging studies. Individual addiction risk cannot be determined from this marker.',
            genotypes: {CC: 'A2/A2', CT: 'A1/A2', TT: 'A1/A1'},
        }],
    },
    FAAH: {
        function: 'Breaks down anandamide and other fatty acid amides.',
        variants: [{
            name: 'C385A', rsid: 'rs324420', aliases: ['Pro129Thr', 'P129T'],
            effect: 'The A allele produces a less stable form of FAAH. Stress, mood and substance-response findings are variable.',
            genotypes: {CC: 'Pro/Pro', AC: 'Pro/Thr · One A allele', AA: 'Thr/Thr · Two A alleles'},
        }],
    },
    ADRA2A: {
        function: 'Encodes the α2A adrenergic receptor, which modulates norepinephrine signaling.',
        variants: [{
            name: '−1291C>G', rsid: 'rs1800544', aliases: ['-1291 C>G'],
            effect: 'Promoter variant studied in attention, working memory and medication response. No validated guanfacine recommendation from this result.',
            alleles: ['CC', 'CG', 'GG'],
        }],
    },
    SLC6A4: {
        function: 'Encodes the transporter that clears serotonin from the space between neurons.',
        variants: [{
            name: '5-HTTLPR', rsid: 'rs4795541', aliases: ['5HTTLPR', 'SERT'],
            effect: 'Promoter length variant. The short form can show lower expression in lab assays. A second marker, rs25531, can also affect expression. SSRI response and side effects cannot be predicted from L/S alone.',
            genotypes: {LL: 'Two long alleles', LS: 'One long and one short allele', SS: 'Two short alleles'},
        }],
    },
    FTO: {
        function: 'Encodes an RNA demethylase. The surrounding region includes regulatory elements linked to body weight.',
        variants: [{
            rsid: 'rs9939609',
            effect: 'The A allele is associated with higher average BMI in population studies. Its effect is modest and does not determine an individual’s weight or diet.',
            genotypes: {TT: 'No A allele at this locus', AT: 'One A allele', AA: 'Two A alleles'},
        }],
    },
    MAOB: {
        function: 'Uses FAD, derived from riboflavin, to oxidize monoamines including phenylethylamine. MAO-B also participates in dopamine metabolism.',
        variants: [{
            aliases: ['MAO-B', 'MAO B'],
            effect: 'Smoking is associated with reduced brain MAO-B activity. A gene name alone cannot determine enzyme activity or show that extra riboflavin would speed it up.',
        }],
    },
    GCH1: {
        function: 'Starts the synthesis of tetrahydrobiopterin (BH₄), a cofactor for enzymes involved in neurotransmitter and nitric oxide production.',
        variants: [{effect: 'An exact variant is needed. Rare pathogenic variants can reduce BH₄ synthesis and cause dopa-responsive dystonia.'}],
    },
    DHFR: {
        function: 'Uses NADPH to reduce folic acid to DHF and then to THF. Also regenerates THF after thymidylate synthesis.',
        notes: ['Methotrexate inhibits DHFR. The common 19 bp marker does not establish how someone will respond to methotrexate.'],
        variants: [{
            name: '19 bp insertion/deletion', rsid: 'rs70991108', aliases: ['19 bp indel'],
            effect: 'Common intron 1 insertion/deletion. Studies disagree on effects on folate measures. This marker cannot establish impaired BH₄ recycling.',
            genotypes: {II: 'Two insertions', ID: 'One insertion and one deletion', DD: 'Two deletions'},
        }],
    },
    TCN2: {
        function: 'Encodes transcobalamin, which carries vitamin B12 in blood for uptake by cells.',
        notes: [
            'Holotranscobalamin is B12 bound to transcobalamin. Total serum B12 also includes B12 bound to haptocorrin.',
            'B12 supports methionine synthase and methylmalonyl-CoA mutase. When B12 is insufficient, methylmalonic acid can rise. Kidney function also affects this marker.',
        ],
        variants: [{
            name: 'Pro259Arg (776C/G)', rsid: 'rs1801198', aliases: ['Pro259Arg', 'P259R', '776C>G', 'TCII', 'TCN2 776C>G'],
            effect: 'Some studies associate GG with lower holotranscobalamin. Results vary across cohorts, and GG alone does not diagnose B12 deficiency.',
            genotypes: {CC: 'Pro/Pro in the historical 776C/G notation', CG: 'Pro/Arg in the historical notation', GG: 'Arg/Arg in the historical notation'},
        }],
    },
    SLC46A1: {
        function: 'Encodes the proton-coupled folate transporter (PCFT), which helps absorb folate in the upper small intestine and also supports folate transport into cerebrospinal fluid.',
        notes: ['The intestinal brush border removes extra glutamate residues from food folates before PCFT absorbs them. SLC19A1 encodes the separate reduced folate carrier.'],
        variants: [{
            name: 'c.1082-1G>A', aliases: ['PCFT c.1082-1G>A', 'PCFT'],
            effect: 'Rare disease-causing splice-site variant that leads to exon 3 skipping. Two disease-causing SLC46A1 copies can cause hereditary folate malabsorption.',
        }],
    },
    LMBRD1: {
        function: 'Encodes LMBD1, which helps direct ABCD4 to the lysosome so B12 can reach the cytoplasm.',
        variants: [{aliases: ['LMBD1', 'cblF'], effect: 'Two disease-causing copies can cause the cblF disorder of intracellular B12 processing.'}],
    },
    ABCD4: {
        function: 'Helps move B12 out of lysosomes so it can be processed into its active forms.',
        variants: [{aliases: ['cblJ'], effect: 'Two disease-causing copies can cause the cblJ disorder of intracellular B12 processing.'}],
    },
    CUBN: {
        function: 'Encodes cubilin, which works with amnionless in the ileum to take up the intrinsic factor–B12 complex.',
        variants: [{aliases: ['cubilin'], effect: 'Certain rare variants in both copies can cause selective B12 malabsorption in Imerslund–Gräsbeck syndrome.'}],
    },
    AMN: {
        function: 'Encodes amnionless, which partners with cubilin to take up the intrinsic factor–B12 complex in the ileum.',
        variants: [{aliases: ['amnionless'], effect: 'Certain rare variants in both copies can cause selective B12 malabsorption in Imerslund–Gräsbeck syndrome.'}],
    },
    CBLIF: {
        function: 'Encodes gastric intrinsic factor, which binds B12 after pancreatic enzymes release it from haptocorrin.',
        variants: [{aliases: ['GIF', 'intrinsic factor'], effect: 'Rare inherited intrinsic factor deficiency can impair B12 absorption. Autoimmune pernicious anemia is a separate cause of impaired absorption.'}],
    },
    FOLH1: {
        function: 'Encodes glutamate carboxypeptidase II (GCPII), which trims food folate polyglutamates before intestinal absorption.',
        variants: [{aliases: ['GCPII', 'glutamate carboxypeptidase II'], effect: 'An exact variant is needed to interpret a result.'}],
    },
    DNMT1: {
        function: 'Uses SAM to maintain DNA methylation patterns after DNA replication.',
        variants: [{effect: 'Cell studies have explored how folate availability can change DNA methylation and microRNA expression. Those findings do not establish a personal nutrient requirement.'}],
    },
    IRS1: {
        function: 'Encodes insulin receptor substrate 1, which helps transmit signals from the insulin receptor.',
        notes: ['The diet trial genotyped rs2943641 near IRS1. The similarly written rs294361 is a different locus.'],
        variants: [{
            rsid: 'rs2943641',
            effect: 'A marker near IRS1 associated with insulin resistance and higher insulin levels. The POUNDS LOST trial compared responses to calorie-restricted diets with different carbohydrate and fat proportions.',
            genotypes: {
                CC: 'The CC group showed greater improvement in insulin resistance on the highest-carbohydrate arm in this trial. That is a group finding, not a personal diet prescription.',
                CT: 'One T allele. The trial commonly grouped CT and TT together. It did not establish a diet rule for CT alone.',
                TT: 'Two T alleles. The trial did not establish a diet rule for TT alone.',
            },
        }],
    },
    AGTR2: {
        function: 'Encodes the angiotensin II type 2 receptor, which participates in cardiovascular signaling.',
        variants: [{
            rsid: 'rs11091046', aliases: ['AGTR rs11091046'],
            alleles: ['A', 'C', 'AA', 'AC', 'CC'],
            effect: 'X-linked 3′ UTR marker studied in athletic cohorts. Associations with athletic status do not identify an individual’s muscle-fiber composition or tell them how to train.',
        }],
    },
    FADS1: {
        function: 'Encodes delta-5 desaturase, an enzyme in long-chain polyunsaturated fatty-acid synthesis.',
        variants: [{
            rsid: 'rs174546',
            effect: 'A marker in the FADS region associated with differences in blood fatty acids and estimated desaturase activity. The result does not measure personal EPA or DHA levels.',
            genotypes: {CC: 'Two C alleles', CT: 'One T allele', TT: 'Two T alleles. Lower EPA or estimated delta-5 desaturase activity has been reported in some cohorts.'},
            guidanceByResult: {
                TT: {encourageFoods: 'For sources of preformed EPA and DHA, consider fatty fish or foods made with algal EPA/DHA.'},
            },
        }],
    },
    FADS2: {
        function: 'Encodes a desaturase involved in converting essential dietary fatty acids into longer-chain forms.',
        variants: [{
            rsid: 'rs1535',
            effect: 'A marker in the linked FADS region associated with differences in fatty-acid profiles. It does not establish an inability to convert plant omega-3 fats or a supplement dose.',
            genotypes: {AA: 'Two A alleles in the common A/G comparison', AG: 'One G allele in the common A/G comparison', GG: 'Two G alleles in the common A/G comparison'},
            guidanceByResult: {
                GG: {encourageFoods: 'Fatty fish or foods made with algal EPA/DHA can provide preformed EPA and DHA.'},
            },
        }],
    },
    PPARG: {
        function: 'Encodes PPARγ, a transcription factor involved in fat-cell development and insulin sensitivity.',
        variants: [{
            name: 'Pro12Ala', rsid: 'rs1801282', aliases: ['P12A'],
            effect: 'The G allele encodes Ala12 in the PPARγ2 isoform. Studies have examined diabetes and dietary-fat associations, without an established high-fat or low-fat diet prescription from this marker.',
            genotypes: {CC: 'Pro/Pro. No Ala12 allele at this site.', CG: 'Pro/Ala. One Ala12 allele.', GG: 'Ala/Ala. Two Ala12 alleles.'},
        }],
    },
    DAOA: {
        function: 'Encodes G72, a protein studied for possible effects on D-amino-acid oxidase and D-serine signaling.',
        variants: [
            {rsid: 'rs778293', alleles: ['AA', 'AG', 'GG'], effect: 'A research marker with mixed association results. It cannot determine D-serine levels, NMDA receptor activity or a cause of urinary symptoms.'},
            {name: 'Arg30Lys', rsid: 'rs2391191', alleles: ['AA', 'AG', 'GG'], effect: 'A coding marker studied in psychiatric association research. An AG result does not establish overactive NMDA signaling or altered D-serine clearance.'},
        ],
    },
    SLC3A1: {
        function: 'Encodes the heavy subunit of a transporter that helps reclaim cystine and dibasic amino acids in the kidney.',
        variants: [{
            name: 'Arg270Ter', rsid: 'rs200483989', aliases: ['c.808C>T', 'p.Arg270Ter'],
            effect: 'The T allele introduces a premature stop. Pathogenic changes in SLC3A1 can cause cystinuria. Checking this single position does not rule out other disease-causing variants.',
            genotypes: {CC: 'No T allele at this position', CT: 'One T allele at this position. Clinical interpretation should consider the full gene result.', TT: 'Two T calls at this position. Confirm with a clinical laboratory.'},
        }],
    },
    SLC7A9: {
        function: 'Encodes the transport subunit that partners with SLC3A1 to reclaim cystine and dibasic amino acids.',
        notes: ['Some people with one pathogenic SLC7A9 variant can have increased urinary cystine or stones. The listed survey markers are not a comprehensive cystinuria test.'],
        variants: ['rs3815760', 'rs1559225', 'rs2287879', 'rs12460876', 'rs10404771'].map(rsid => ({
            rsid, effect: 'Marker listed in the notes. This position alone does not establish or rule out cystinuria.',
        })),
    },
    SUOX: {
        function: 'Encodes sulfite oxidase, a molybdenum-dependent enzyme that converts sulfite to sulfate.',
        notes: ['MOCS refers here to molybdenum cofactor synthesis and SULT to a family of sulfotransferases. The notes give no exact marker for either.'],
        variants: [{aliases: ['sulfite oxidase'], effect: 'Rare pathogenic changes can cause sulfite oxidase deficiency. A common CBS marker does not establish low SUOX activity or molybdenum depletion.'}],
    },
    DAO: {
        function: 'Encodes D-amino-acid oxidase, which can degrade D-serine.',
        variants: [{aliases: ['DAAO', 'D-amino acid oxidase'], effect: 'The notes discuss this pathway alongside DAOA, a separate gene. No exact DAO marker was supplied.'}],
    },
    AOC1: {
        function: 'Encodes diamine oxidase, an enzyme involved in histamine breakdown.',
        variants: [{aliases: ['diamine oxidase'], effect: 'Also called DAO in histamine discussions. It is distinct from D-amino-acid oxidase. No exact marker was supplied.'}],
    },
    CA2: {
        function: 'Encodes carbonic anhydrase II, which helps interconvert carbon dioxide and bicarbonate.',
        variants: [{effect: 'Rare pathogenic variants in both copies can cause a syndrome that includes osteopetrosis and renal tubular acidosis. An exact variant is needed.'}],
    },
    TCIRG1: {
        function: 'Provides a subunit of the proton pump osteoclasts use to acidify the bone-resorption compartment.',
        variants: [{effect: 'Rare pathogenic variants that disrupt this pump can cause osteopetrosis. An exact variant is needed.'}],
    },
};

const panelGeneGroups = [
    ['Listed in the potassium-excretion panel. The notes do not identify an exact marker or establish an individual’s potassium handling.', {
        LOC101927609: 'An uncharacterized human locus.',
        FKBP8: 'Encodes a membrane-associated immunophilin involved in protein folding and mitochondrial signaling.',
        LOC107986606: 'A locus listed under an NCBI LOC identifier.',
        PPP3R1: 'Encodes the regulatory subunit of calcineurin, a calcium-dependent phosphatase.',
        CHCHD3: 'Encodes a protein involved in organizing mitochondrial inner-membrane structure.',
        PCDH9: 'Encodes protocadherin 9, a cell-adhesion protein.',
        LOC105372130: 'A locus also named in the sodium-excretion list.',
    }],
    ['Listed in the sodium-excretion panel. The notes do not identify an exact marker or establish an individual’s sodium handling.', {
        FUT1: 'Encodes a fucosyltransferase involved in forming blood-group H antigen.',
        GCKR: 'Encodes glucokinase regulatory protein, which regulates liver glucose handling.',
        GIPR: 'Encodes the receptor for glucose-dependent insulinotropic polypeptide.',
        MLLT10: 'Encodes a protein involved in chromatin regulation.',
        MLIP: 'Encodes a protein initially identified through its interaction with lamin A/C.',
        MLXIPL: 'Encodes ChREBP, a glucose-responsive regulator of carbohydrate and lipid metabolism.',
        DCDC1: 'Encodes a protein with doublecortin domains.',
        ARPP21: 'Encodes a cyclic AMP-regulated phosphoprotein.',
        DCTPP1: 'Encodes a nucleotide triphosphatase that acts on dCTP and related substrates.',
        LOC102724934: 'A locus listed under an NCBI LOC identifier.',
        JMJD1C: 'Encodes a chromatin-associated protein involved in transcriptional regulation.',
        LINC02588: 'A long intergenic noncoding RNA locus.',
        STK24: 'Encodes a serine/threonine kinase involved in cellular signaling.',
        RARB: 'Encodes retinoic acid receptor beta, a transcriptional regulator.',
        NRXN3: 'Encodes a synaptic cell-adhesion protein.',
        ADH1B: 'Encodes an alcohol dehydrogenase that converts ethanol to acetaldehyde. This panel did not name the alcohol-metabolism marker.',
        LINC01524: 'A long intergenic noncoding RNA locus.',
        LOC105379109: 'A locus listed under an NCBI LOC identifier.',
        LOC730100: 'A locus listed under an NCBI LOC identifier.',
        KCTD13: 'Encodes an adaptor in a ubiquitin ligase complex.',
        CABCOCO1: 'Encodes a protein with calcium-binding and coiled-coil domains.',
        BABAM2: 'Encodes a component of a BRCA1-associated complex involved in DNA damage responses.',
        TSNARE1: 'Encodes a protein studied in membrane trafficking.',
    }],
    ['Listed in the selenium panel. The notes do not identify an exact marker or establish a selenium requirement.', {
        SELENOF: ['Encodes an endoplasmic-reticulum selenoprotein associated with protein quality control.', 'SEP15'],
        SELENOP: ['Encodes selenoprotein P, which transports selenium in the blood.', 'SEPP1'],
        GPX4: 'Encodes a selenoprotein that reduces lipid hydroperoxides.',
        AGA: 'Encodes aspartylglucosaminidase, a lysosomal enzyme that breaks down glycoprotein fragments.',
        SLC39A11: 'Encodes ZIP11, a member of a metal-ion transporter family.',
        DMGDH: 'Encodes dimethylglycine dehydrogenase, a mitochondrial enzyme in choline and betaine metabolism.',
        HOMER1: 'Encodes a scaffold involved in organizing postsynaptic signaling.',
    }],
    ['Listed in the vitamin D or K panel. The notes do not specify an exact marker or establish a supplement dose.', {
        CYP4F2: 'Encodes an enzyme involved in vitamin K oxidation and clearance.',
        DHCR7: 'Converts 7-dehydrocholesterol to cholesterol, drawing from a precursor also used for skin vitamin D synthesis.',
        NADSYN1: 'Encodes an enzyme in NAD synthesis. It lies near DHCR7 at a locus studied in vitamin D association research.',
        CYP2R1: 'Encodes a vitamin D 25-hydroxylase.',
        GC: 'Encodes the vitamin D-binding protein that transports vitamin D metabolites in blood.',
        C10orf88: 'A protein-coding locus listed in the vitamin D panel.',
    }],
    ['Listed in the muscle or blood-marker panel. The notes do not identify an exact marker, so the panel entry cannot predict a personal training response or lab result.', {
        ACVR1: 'Encodes a type I BMP receptor involved in cell differentiation.',
        PRKAA2: 'Encodes an AMPK catalytic subunit involved in cellular energy sensing.',
        CCL2: 'Encodes a chemokine that recruits monocytes.',
        CCR2: 'Encodes a chemokine receptor that responds to signals including CCL2.',
        HIF1A: 'Encodes a transcription factor subunit involved in responses to low oxygen.',
        IL15RA: 'Encodes the alpha subunit of the interleukin-15 receptor.',
        SLC30A8: 'Encodes ZnT8, a zinc transporter important in insulin granules.',
        MSTN: 'Encodes myostatin, a signal that limits skeletal muscle growth.',
        CKM: 'Encodes muscle creatine kinase, which helps buffer cellular ATP.',
        LILRB5: 'Encodes a leukocyte immunoglobulin-like receptor. The locus has been studied in relation to serum creatine kinase.',
        CPN1: 'Encodes the catalytic subunit of plasma carboxypeptidase N.',
        ANO5: 'Encodes a membrane protein implicated in skeletal muscle membrane repair.',
        CD163L1: 'Encodes a scavenger-receptor-like protein expressed in myeloid cells.',
        CD163: 'Encodes a scavenger receptor involved in clearing hemoglobin–haptoglobin complexes.',
        GAPDHP31: ['A GAPDH-related pseudogene.', 'GAPDH31'],
        LINC00393: 'A long intergenic noncoding RNA locus.',
        LDHA: 'Encodes the A subunit of lactate dehydrogenase, which interconverts pyruvate and lactate.',
        STAB1: 'Encodes stabilin-1, a scavenger receptor.',
        CSF1: 'Encodes a growth factor that supports monocyte and macrophage development.',
        CFH: 'Encodes complement factor H, a regulator of complement activation.',
        'HLA-DQB1': 'Encodes a subunit of the HLA-DQ class II antigen-presenting complex.',
        NINJ1: 'Encodes ninjurin-1, a membrane protein studied in cell adhesion and membrane rupture.',
        NUP160: 'Encodes a component of the nuclear pore complex.',
        PTPRJ: 'Encodes a receptor-type protein tyrosine phosphatase.',
        IL6: 'Encodes interleukin-6, a cytokine with immune and metabolic signaling roles.',
        TNF: 'Encodes tumor necrosis factor, an inflammatory signaling protein.',
        MYLK: 'Encodes myosin light chain kinase, which participates in regulating contraction.',
        IGF2: 'Encodes insulin-like growth factor 2, which participates in growth and development.',
        SPP1: 'Encodes osteopontin, a protein involved in cell adhesion, bone and immune processes.',
        AMPD1: 'Encodes muscle AMP deaminase, an enzyme in purine nucleotide metabolism.',
        ACTN3: 'Encodes alpha-actinin-3, a structural protein in fast skeletal muscle fibers.',
        IL1B: 'Encodes interleukin-1 beta, a cytokine involved in inflammatory signaling.',
    }],
    ['The notes mention the pathway without an exact result for this gene.', {
        ELOVL2: ['Encodes a fatty-acid elongase involved in long-chain polyunsaturated fatty-acid synthesis.', 'EVOLV2'],
        MOCS1: 'Participates in synthesizing the molybdenum cofactor used by sulfite oxidase.',
        MOCS2: 'Encodes subunits of molybdopterin synthase in the molybdenum cofactor pathway.',
        MOCS3: 'Participates in sulfur transfer during molybdenum cofactor biosynthesis.',
    }],
];

for (const [effect, entries] of panelGeneGroups) {
    for (const [symbol, value] of Object.entries(entries)) {
        const [role, ...aliases] = Array.isArray(value) ? value : [value];
        geneKnowledge[symbol] = {function: role, variants: [{effect, aliases}]};
    }
}

const relatedExperiences = {
    COMT: [
        'COMT variant unspecified · One person reported tolerating a methyl-free multivitamin. Others reported anxiety or feeling wired with methylated B vitamins.',
    ],
    MTHFR: [
        'Mixed mood, energy and sleep responses to methylfolate. One person reported fewer side effects with phosphatidylcholine, TMG, glycine, vitamin A, zinc and copper.',
        'Some reported preferring hydroxocobalamin, adenosylcobalamin, folinic acid or a methyl-free B complex. Others described feeling overstimulated with methyl-B12 or methylated multivitamins.',
        'Niacin and magnesium glycinate came up in reports of anxiety after supplements, alongside discussion of riboflavin and choline.',
        'Reports mentioned leafy greens, legumes, beets and liver, and mixed reactions to caffeine, alcohol and fortified foods. Some people also discussed gluten-free, low-histamine or low-sulfur diets.',
    ],
    CBS: [
        'Reports discussed changing intake of sulfur-rich foods, alcohol, sulfite additives and supplements such as NAC, glutathione and molybdenum. Most did not identify an exact CBS marker. These accounts do not establish a diet or show that a person has elevated sulfites or ammonia.',
    ],
    BHMT: [
        'Reports on homocysteine discussed choline- and betaine-rich foods, sunflower lecithin, B vitamins, betaine and creatine. They did not establish that an rs651852 result determines BHMT speed or the need for those supplements.',
    ],
};

const combinedFolates = 'Self-reported C677T and A1298C heterozygosity · One person suggested glycine or niacin for supplement-related symptoms. No outcome was reported.';

const reportedMethylfolateReaction = {
    label: 'Individual report: C677T TT and COMT Val/Met',
    requiresSelection: true,
    outcome: 'A commenter reported prickling and stinging while taking methylfolate and feeling jittery with hydroxocobalamin. They reported a prior homocysteine result of 8.7. The thread provides no follow-up outcome after changing supplements.',
};

geneKnowledge.COMT.variants.find(variant => variant.rsid === 'rs4680').reports.push({
    ...reportedMethylfolateReaction, calls: ['AG'],
});
geneKnowledge.MTHFR.variants.find(variant => variant.rsid === 'rs1801133').reports.push({
    ...reportedMethylfolateReaction, calls: ['TT'],
});
geneKnowledge.VDR.variants.find(variant => variant.rsid === 'rs731236').reports.push({
    label: 'Individual report: VDR Taq +/+',
    calls: ['+/+'], requiresSelection: true,
    outcome: 'A commenter who reported VDR Taq +/+ said they take vitamin D3 with K2. They gave no measured outcome for that combination.',
});
relatedExperiences.COMT.push(
    'One poster described anxiety, poor sleep and normal measured homocysteine. They described their COMT as slow and homozygous and mentioned MTHFR, without reporting the marker IDs or allele letters. They reported a bad experience with a methylated B complex and some relief after one try of L-theanine. A different commenter reported anxiety and sleeplessness with L-theanine.',
    'One commenter with self-described slow COMT reported less anxiety with creatine. Another reported insomnia with magnesium glycinate and said they use malate and citrate. Other replies discussed magnesium taurate, exercise, saffron and a probiotic, without supplying COMT allele letters for those experiences.',
);
relatedExperiences.MTHFR.push(
    'Commenters discussed plain and liquid riboflavin and riboflavin-5-phosphate. Experiences differed. Some preferred plain riboflavin, and one commenter reported preferring riboflavin-5-phosphate. Replies also suggested checking B12 and discussed hydroxocobalamin. These suggestions were not paired with a confirmed genotype and follow-up outcome.',
);
relatedExperiences.CBS.push(
    'A commenter reported feeling better after trying molybdenum and topical magnesium chloride for symptoms they associated with brassicas, alliums and eggs. They gave no exact CBS result.',
);
