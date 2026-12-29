'use strict';

const canonical = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const byGene = new Map(Object.entries(geneKnowledge).map(([gene, record]) => {
    const variants = record.variants.map(variant => ({
        gene,
        role: record.function,
        ...record.nutrition,
        ...variant,
    }));
    return [canonical(gene), {gene, variants}];
}));
const variants = [...byGene.values()].flatMap(entry => entry.variants);
const lookupByRsid = new Map(variants.filter(variant => variant.rsid).map(variant => [variant.rsid, variant]));
const variantName = variant => variant.name ?? variant.rsid;
const fullName = variant => [variant.gene, variantName(variant)].filter(Boolean).join(' ');
const nutritionColumns = [
    ['encourage', 'encourageSupplements', 'encourageFoods'],
    ['avoid', 'avoidSupplements', 'avoidFoods'],
];
const form = document.querySelector('#variant-form');
const input = document.querySelector('#variant-query');
const entry = document.querySelector('#variant-entry');
const status = document.querySelector('#variant-status');
const genePicker = document.querySelector('#gene-picker');
const tableBody = document.querySelector('#variant-rows');

function findScope(identifier) {
    const key = canonical(identifier);
    if (!key) return undefined;

    const gene = byGene.get(key);
    if (gene) return gene;

    const rsid = identifier.match(/\brs\d+\b/i)?.[0];
    const variant = variants.find(item => {
        const aliases = [fullName(item), item.name, item.rsid, ...(item.aliases ?? [])].filter(Boolean).map(canonical);
        if (aliases.includes(key)) return true;
        if (!rsid || rsid.toLowerCase() !== item.rsid) return false;
        const remainder = canonical(identifier.replace(rsid, ''));
        return remainder === canonical(item.gene) || aliases.includes(remainder);
    });
    if (!variant) return undefined;
    return {gene: variant.gene, variants: [variant]};
}

function paragraph(text, className) {
    const element = document.createElement('p');
    element.textContent = text;
    if (className) element.className = className;
    return element;
}

function renderConsequences(cell, variant, value, result, reports) {
    cell.replaceChildren(paragraph(variant.effect));
    if (variant.studyContext) cell.append(paragraph(variant.studyContext, 'anecdotal-text'));
    if (result.kind === 'valid') {
        const shown = result.translated ? `${value} corresponds to ${result.call}` : result.call;
        const status = result.status ? ` · ${result.status}` : '';
        const equivalent = !result.translated && result.equivalent && callKey(result.equivalent) !== callKey(result.call)
            ? ` (${result.equivalent} on the opposite strand)` : '';
        cell.append(paragraph(`${shown}${status} in the lookup’s convention${equivalent}.`, 'result-effect'));
        if (variant.genotypes?.[result.call]) cell.append(paragraph(variant.genotypes[result.call], 'result-effect'));
    } else {
        const issue = result.kind === 'flag' ? variant.flag ?? genotypeIssue(result) : genotypeIssue(result);
        if (issue) cell.append(paragraph(issue, 'result-effect'));
    }
    for (const report of reports) {
        cell.append(paragraph(report.label, 'anecdotal-label'), paragraph(report.outcome, 'anecdotal-text'));
    }
}

function reportComparison(variant) {
    if (!variant?.reportComparison) return '—';
    const reported = variant.reportComparison;
    const result = normalizeGenotype(variant, reported);
    if (result.kind !== 'valid') return `${reported} (as reported)`;
    return result.equivalent && callKey(result.call) !== callKey(result.equivalent)
        ? `${result.call} (${result.equivalent})` : result.call;
}

function activeAnecdotes(variant, result) {
    const call = result.call ?? result.flag;
    return [variant.anecdotes, ...(variant.reports ?? [])].filter(report =>
        report && (!report.calls || (call ? report.calls.includes(call)
            : result.kind === 'empty' && !report.requiresSelection)));
}

function renderRow(variant, values, updateExperiences, imported) {
    const row = document.createElement('tr');
    const marker = document.createElement('th');
    marker.scope = 'row';
    marker.textContent = imported ? fullName(variant) : (variant.name ?? (variant.rsid ? variant.gene : 'Gene overview'));
    if (variant.rsid) {
        const rsid = document.createElement('span');
        rsid.className = 'variant-rsid';
        rsid.textContent = variant.rsid;
        marker.append(rsid);
    }
    row.append(marker);

    const reported = row.insertCell();
    const selection = values.get(variant) ?? {value: ''};
    const options = genotypeOptions(variant);
    row.insertCell().textContent = reportComparison(variant);
    const role = row.insertCell();
    role.textContent = variant.role;
    const consequences = row.insertCell();
    const nutritionCells = nutritionColumns.map(() => row.insertCell());

    function updateRow({value, strand}) {
        const result = normalizeGenotype(variant, value, strand);
        const reports = activeAnecdotes(variant, result);
        const guidance = variant.guidanceByResult?.[result.call ?? result.flag];
        renderConsequences(consequences, variant, value, result, reports);
        nutritionColumns.forEach((keys, index) => {
            const cell = nutritionCells[index];
            cell.replaceChildren();
            const advice = new Set(keys.map(key => guidance?.[key] ?? variant[key]).filter(Boolean));
            for (const item of advice) cell.append(paragraph(item));
            for (const report of reports) {
                const items = keys.map(key => report[key]).filter(Boolean);
                if (items.length) cell.append(paragraph(`(${items.join(', ')})`, 'anecdotal-text'));
            }
            if (!cell.hasChildNodes()) cell.textContent = '—';
        });
    }

    if (imported) {
        reported.textContent = [imported.call, imported.flag].filter(Boolean).join(' · ');
        updateRow(selection);
        return row;
    }
    if (options.length) {
        const picker = document.createElement('select');
        picker.className = 'reported-alleles';
        picker.setAttribute('aria-label', `Result for ${fullName(variant)}`);
        picker.append(new Option('Select', ''));
        const initial = normalizeGenotype(variant, selection.value);
        const initialKey = callKey(selection.value.replace('/', ''));
        const chosen = options.findIndex(option => {
            if (!option.strand) return option.value === initial.flag;
            const strand = initial.translated ? 'opposite' : 'conventional';
            return initial.kind === 'valid' && callKey(option.value) === initialKey && option.strand === strand;
        });
        options.forEach((option, index) => picker.append(new Option(option.label, String(index))));
        if (selection.value && chosen < 0) {
            const original = new Option(selection.value, 'entered');
            original.disabled = true;
            picker.append(original);
            picker.value = original.value;
        } else if (chosen >= 0) {
            picker.value = String(chosen);
        }
        picker.addEventListener('change', () => {
            const next = options[picker.value] ?? {value: ''};
            values.set(variant, next);
            updateRow(next);
            updateExperiences();
        });
        reported.append(picker);
    } else {
        reported.textContent = selection.value || '—';
    }
    updateRow(selection);
    return row;
}

function renderNoteList(section, items) {
    section.querySelector('ul').replaceChildren(...items.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
    }));
    section.hidden = items.length === 0;
}

function renderTable(scope, reportValue) {
    const {gene, variants: rows} = scope;
    const values = new Map();
    const ambiguous = Boolean(reportValue) && rows.length > 1;
    if (reportValue && !ambiguous) values.set(rows[0], {value: reportValue});
    const instruction = document.querySelector('#variant-instruction');
    instruction.textContent = ambiguous ? 'Select allele letters on a row, or search by variant to use your report flag.' : '';
    instruction.hidden = !ambiguous;
    document.querySelector('#variant-gene').textContent = gene;
    const experiences = document.querySelector('#other-experiences');
    renderNoteList(document.querySelector('#pathway-notes'), geneKnowledge[gene].notes ?? []);

    function updateExperiences() {
        const items = [...(gene === 'COMT' && !rows.some(row => row.rsid === 'rs4680') ? [] : relatedExperiences[gene] ?? [])];
        if (gene === 'MTHFR' && rows.length === 2 && rows.every(row => {
            const {value = '', strand} = values.get(row) ?? {};
            return normalizeGenotype(row, value, strand).call === (row.rsid === 'rs1801133' ? 'CT' : 'AC');
        })) {
            items.unshift(combinedFolates);
        }
        renderNoteList(experiences, items);
    }
    tableBody.replaceChildren(...rows.map(variant => renderRow(variant, values, updateExperiences)));
    updateExperiences();
}

function lookup() {
    const query = input.value.trim().replace(/[−–]/g, '-');
    const match = query.match(/^(.*?)[\s,:]+\(?([+-](?:\s*\/\s*[+-])?|[A-Z](?:\s*\/?\s*[A-Z])?)\)?$/i);
    const fullMatch = match && /^[+-]/.test(match[2]) ? undefined : findScope(query);
    const scope = fullMatch ?? findScope(match?.[1] ?? query);
    const reportValue = match && !fullMatch ? match[2].toUpperCase().replace(/\s/g, '') : '';
    entry.hidden = !scope;
    status.hidden = Boolean(scope);
    for (const button of genePickerButtons) {
        button.setAttribute('aria-pressed', String(button.textContent === scope?.gene));
    }
    if (!scope) {
        status.textContent = /\brs294361\b/i.test(query)
            ? 'The IRS1 diet study used rs2943641. Search that exact ID to see its findings. rs294361 is a different locus.'
            : 'No matching gene or variant. Try a gene symbol or an exact rsID.';
        status.focus();
        return;
    }
    renderTable(scope, reportValue);
    entry.focus();
}

function parseReportLine(line) {
    const source = line.trim().replace(/[−–]/g, '-');
    if (!source || /^(?:gene\b.*\brs\s*id\b|(?:#\s*)?rsid\b.*\bgenotype\b)/i.test(source.replace(/^\|\s*/, ''))
        || /^[\s|:\-]+$/.test(source)) return null;
    const id = source.match(/\brs\d+\b/i)?.[0].toLowerCase();
    const variant = lookupByRsid.get(id);
    const tail = id ? source.slice(source.toLowerCase().indexOf(id) + id.length) : '';
    const parts = tail.trim().replace(/^[\t,|;\s"]+/, '');
    const call = parts.match(/^([ACGTIDLS]\s*\/\s*[ACGTIDLS]|[ACGTIDLS]{1,2})(?=[\s,|;":]|$)/i)?.[1].toUpperCase().replace(/\s/g, '');
    const flag = parts.match(/(?:^|[\s,|;"])([+-](?:\s*\/\s*[+-])?)(?=[\s,|;"]|$)/)?.[1].replace(/\s/g, '');
    const missing = source.match(/no call|not genotyped|not found/i)?.[0] || (/^(?:--|n\/a)(?=\W|$)/i.test(parts) ? 'No call' : '');
    return {source, variant, call, flag, missing};
}

function buildReport(event) {
    event.preventDefault();
    const rows = document.querySelector('#bulk-query').value.split(/\r?\n/).map(parseReportLine).filter(Boolean);
    const summary = document.querySelector('#variant-instruction');
    entry.hidden = !rows.length;
    status.hidden = Boolean(rows.length);
    if (!rows.length) {
        status.textContent = 'Paste at least one report row.';
        status.focus();
        return;
    }

    let matched = 0;
    const rendered = rows.map(item => {
        const value = item.call ?? item.flag ?? '';
        const result = item.variant ? normalizeGenotype(item.variant, value) : {kind: 'empty'};
        const conflict = item.call && item.flag && result.status && result.status !== reportFlag(item.flag);
        if (result.kind === 'valid' && !item.missing && !conflict) {
            matched++;
            return renderRow(item.variant, new Map([[item.variant, {value}]]), undefined, item);
        }
        const row = document.createElement('tr');
        const marker = document.createElement('th');
        marker.scope = 'row';
        marker.textContent = item.variant ? `${fullName(item.variant)} (${item.variant.rsid})` : item.source;
        row.append(marker);
        row.insertCell().textContent = item.missing || [item.call, item.flag].filter(Boolean).join(' · ') || '—';
        row.insertCell().textContent = reportComparison(item.variant);
        row.insertCell().textContent = item.variant?.role ?? '—';
        row.insertCell().textContent = item.missing ? 'No result available for interpretation.'
            : conflict ? `These letters correspond to ${result.status} here. Check the report’s flag convention.`
                : item.variant ? genotypeIssue(result) || 'Check the allele call or flag.'
                    : 'No matching rsID in the lookup. Check the pasted row.';
        nutritionColumns.forEach(() => { row.insertCell().textContent = '—'; });
        return row;
    });
    for (const button of genePickerButtons) button.setAttribute('aria-pressed', 'false');
    renderNoteList(document.querySelector('#pathway-notes'), []);
    renderNoteList(document.querySelector('#other-experiences'), []);
    document.querySelector('#variant-gene').textContent = 'Pasted report';
    summary.textContent = `${matched} matched · ${rows.length - matched} need review. Report flags are shown as supplied.`;
    summary.hidden = false;
    tableBody.replaceChildren(...rendered);
    entry.focus();
}

const featured = ['COMT', 'VDR', 'MTHFR', 'MTRR'];
const otherGenes = Object.keys(geneKnowledge).filter(gene => gene !== 'ACAT' && !featured.includes(gene)).sort();
const genePickerButtons = [];
const allGenes = [...featured, ...otherGenes];
for (const [index, symbol] of allGenes.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = symbol;
    button.dataset.geneButton = 'true';
    button.hidden = index >= 3;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
        input.value = symbol;
        lookup();
    });
    genePicker.append(button);
    genePickerButtons.push(button);
}

if (genePickerButtons.length > 3) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'gene-picker-toggle';
    toggle.textContent = '....';
    toggle.setAttribute('aria-label', 'Show more genes');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        genePickerButtons.slice(3).forEach(button => { button.hidden = expanded; });
        toggle.setAttribute('aria-expanded', String(!expanded));
        toggle.textContent = expanded ? '....' : 'Show less';
        toggle.setAttribute('aria-label', expanded ? 'Show more genes' : 'Show fewer genes');
    });
    genePicker.append(toggle);
}

form.addEventListener('submit', event => {
    event.preventDefault();
    lookup();
});
document.querySelector('#bulk-form').addEventListener('submit', buildReport);
