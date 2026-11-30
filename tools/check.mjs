// Le juge du dépôt, à la place du playground Langium (même moteur : la grammaire est
// interprétée par `createServicesForGrammar`, sans code généré ni validation écrite à la main).
//
//   node tools/check.mjs              grammaire, examples/*/program.chuno (doivent passer),
//                                     examples/invalid/*.chuno (doivent être rejetés),
//                                     examples/flagged/*.chuno (acceptés, à tort)
//   node tools/check.mjs --coverage   idem, puis écrit docs/COVERAGE.md
//   node tools/check.mjs fichier…     analyse ces fichiers et affiche erreurs ou AST (--ast)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createLangiumGrammarServices, createServicesForGrammar } from 'langium/grammar';
import { AstUtils, CstUtils, EmptyFileSystem, GrammarAST, URI } from 'langium';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const GRAMMAR = path.join(ROOT, 'lang', 'minichuno.langium');
const args = process.argv.slice(2);
const flags = new Set(args.filter(a => a.startsWith('--')));
const files = args.filter(a => !a.startsWith('--'));

let n = 0;
async function build(services, text, ext) {
    const doc = services.shared.workspace.LangiumDocumentFactory.fromString(text, URI.parse(`memory:/f${n++}${ext}`));
    await services.shared.workspace.DocumentBuilder.build([doc], { validation: true });
    return doc;
}
const errorsOf = doc => (doc.diagnostics ?? []).filter(d => d.severity === 1)
    .map(d => `${d.range.start.line + 1}:${d.range.start.character + 1} ${d.message.split('\n')[0]}`);

// ---- la grammaire elle-même
const grammarText = fs.readFileSync(GRAMMAR, 'utf8');
const grammarDoc = await build(createLangiumGrammarServices(EmptyFileSystem).grammar, grammarText, '.langium');
const grammarIssues = (grammarDoc.diagnostics ?? []).filter(d => d.severity <= 2);
if (grammarIssues.length) {
    for (const d of grammarIssues) console.log(`grammaire ${d.range.start.line + 1}: ${d.message}`);
    process.exit(1);
}
// Chevrotain signale les alternatives ambiguës sur la console : on les compte comme des échecs.
const ambiguities = [];
const log = console.log;
console.log = (...a) => { if (String(a[0]).includes('Ambiguous')) ambiguities.push(a.join(' ')); else log(...a); };
const services = await createServicesForGrammar({ grammar: grammarText });
const ext = services.LanguageMetaData.fileExtensions[0];
const parse = async text => build(services, text, ext);
await parse('game Probe');   // force la construction du parseur
console.log = log;
if (ambiguities.length) { ambiguities.forEach(a => console.log(a)); process.exit(1); }

if (files.length) {
    for (const f of files) {
        const doc = await parse(fs.readFileSync(f, 'utf8'));
        const errs = errorsOf(doc);
        console.log(`${errs.length ? 'KO' : 'OK'} ${f}`);
        errs.forEach(e => console.log('   ' + e));
        if (flags.has('--ast')) console.log(services.serializer.JsonSerializer.serialize(doc.parseResult.value, { space: 2 }));
    }
    process.exit(0);
}

// ---- les programmes
const exDir = path.join(ROOT, 'examples');
const valid = fs.readdirSync(exDir).filter(d => d !== 'invalid' && fs.existsSync(path.join(exDir, d, 'program.chuno'))).sort()
    .map(d => ({ name: d, file: path.join(exDir, d, 'program.chuno') }));
const invalidDir = path.join(exDir, 'invalid');
const invalid = fs.readdirSync(invalidDir).filter(f => f.endsWith('.chuno')).sort()
    .map(f => ({ name: f, file: path.join(invalidDir, f) }));

let failed = 0;
const hits = new Map();           // élément de grammaire -> ensemble de programmes
const grammar = grammarDoc.parseResult.value;
const ruleOf = el => AstUtils.getContainerOfType(el, GrammarAST.isAbstractRule);
// le CST pointe vers la grammaire reconstruite par createServicesForGrammar : on retrouve
// l'élément de la grammaire lue ici par sa position dans le texte
const key = el => `${el.$cstNode.offset}:${el.$cstNode.end}`;

const infixKeywords = AstUtils.streamAllContents(grammar)
    .filter(el => GrammarAST.isKeyword(el) && GrammarAST.isInfixRule(ruleOf(el))).toArray();

console.log('Programmes valides');
for (const p of valid) {
    const doc = await parse(fs.readFileSync(p.file, 'utf8'));
    const errs = errorsOf(doc);
    console.log(`  ${errs.length ? 'KO' : 'OK'} ${p.name}`);
    errs.forEach(e => console.log('       ' + e));
    if (errs.length) failed++;
    for (const node of CstUtils.streamCst(doc.parseResult.value.$cstNode)) {
        const src = node.grammarSource;
        if (!src?.$cstNode) continue;
        if (!hits.has(key(src))) hits.set(key(src), new Set());
        hits.get(key(src)).add(p.name);
    }
    // les opérateurs d'une règle `infix` n'ont pas de nœud CST rattaché à la grammaire :
    // on les retrouve dans l'AST (propriété `operator`)
    for (const node of AstUtils.streamAllContents(doc.parseResult.value)) {
        if (typeof node.operator !== 'string') continue;
        for (const kw of infixKeywords.filter(k => k.value === node.operator)) {
            if (!hits.has(key(kw))) hits.set(key(kw), new Set());
            hits.get(key(kw)).add(p.name);
        }
    }
}
console.log('Programmes à rejeter');
for (const p of invalid) {
    const doc = await parse(fs.readFileSync(p.file, 'utf8'));
    const errs = errorsOf(doc);
    console.log(`  ${errs.length ? 'OK (rejeté)' : 'KO (accepté !)'} ${p.name}`);
    if (errs.length) console.log('       ' + errs[0]); else failed++;
    p.error = errs[0];
}

console.log('Programmes acceptés à tort (il faudra un validateur)');
const flaggedDir = path.join(exDir, 'flagged');
for (const f of fs.readdirSync(flaggedDir).filter(f => f.endsWith('.chuno')).sort()) {
    const text = fs.readFileSync(path.join(flaggedDir, f), 'utf8');
    const errs = errorsOf(await parse(text));
    console.log(`  ${errs.length ? 'KO (rejeté)' : 'OK (accepté)'} ${f}`);
    console.log('       ' + text.split('\n')[1].replace(/^\/\/ /, ''));
    if (errs.length) failed++;
}

// ---- couverture : chaque mot-clé, appel de règle et référence croisée de la grammaire
const points = [];
for (const el of AstUtils.streamAllContents(grammar)) {
    if (GrammarAST.isKeyword(el) || GrammarAST.isRuleCall(el) || GrammarAST.isCrossReference(el)) {
        const rule = ruleOf(el);
        if (!rule || GrammarAST.isTerminalRule(rule)) continue;
        if (GrammarAST.isRuleCall(el) && GrammarAST.isCrossReference(el.$container)) continue;
        if (GrammarAST.isInfixRule(rule) && GrammarAST.isRuleCall(el)) continue;   // l'opérande : toujours atteint
        points.push({ el, rule: rule.name, text: el.$cstNode.text, line: el.$cstNode.range.start.line + 1 });
    }
}
// Quels programmes utilisent une règle ? Ceux qui atteignent un de ses éléments, ou un appel
// vers elle. Une règle de pure délégation (`Step: MoveStep | PassStep | …`) ne laisse pas
// toujours de nœud CST à son nom : à défaut, elle hérite des programmes des règles qu'elle appelle.
const ruleHit = new Map();
const addHit = (rule, progs) => {
    if (!ruleHit.has(rule)) ruleHit.set(rule, new Set());
    progs.forEach(x => ruleHit.get(rule).add(x));
};
for (const pt of points) {
    const s = hits.get(key(pt.el));
    if (!s) continue;
    addHit(pt.rule, s);
    if (GrammarAST.isRuleCall(pt.el) && GrammarAST.isParserRule(pt.el.rule.ref)) addHit(pt.el.rule.ref.name, s);
}
let changed = true;
while (changed) {
    changed = false;
    for (const rule of grammar.rules.filter(GrammarAST.isParserRule)) {
        if (ruleHit.has(rule.name)) continue;
        const pts = points.filter(pt => pt.rule === rule.name);
        if (!pts.length || !pts.every(pt => GrammarAST.isRuleCall(pt.el))) continue;
        const callees = pts.map(pt => ruleHit.get(pt.el.rule.ref?.name)).filter(Boolean);
        if (callees.length) { callees.forEach(c => addHit(rule.name, c)); changed = true; }
    }
}
const covered = pt => hits.has(key(pt.el))
    || (GrammarAST.isRuleCall(pt.el) && GrammarAST.isParserRule(pt.el.rule.ref) && ruleHit.has(pt.el.rule.ref.name));
const missing = points.filter(pt => !covered(pt));
console.log(`Couverture : ${points.length - missing.length}/${points.length} éléments de la grammaire`);
missing.forEach(pt => console.log(`  non couvert : ${pt.rule}, ligne ${pt.line} : ${pt.text}`));
if (missing.length) failed++;

if (flags.has('--coverage')) {
    const rules = grammar.rules.filter(r => !GrammarAST.isTerminalRule(r));
    const short = name => name.replace(/^example_/, '');
    let md = `# Couverture de la grammaire\n\n`;
    md += `Fichier produit par \`npm run coverage\` : ne pas le modifier à la main.\n\n`;
    md += `Un **élément** est un mot-clé, un appel de règle ou une référence croisée de \`lang/minichuno.langium\`.\n`;
    md += `Couvrir tous les éléments couvre toutes les alternatives (\`|\`) et le côté « présent » de toutes\n`;
    md += `les options (\`?\`) et répétitions (\`*\`, \`+\`). Le côté « absent » d'une option n'est pas mesuré.\n\n`;
    md += `**${points.length - missing.length} éléments couverts sur ${points.length}**, par ${valid.length} programmes.\n\n`;
    md += `## Règle → programmes\n\n| Règle | Éléments couverts | Programmes (examples/example_…) |\n|---|---|---|\n`;
    for (const r of rules) {
        const pts = points.filter(pt => pt.rule === r.name);
        const ok = pts.filter(covered).length;
        const progs = [...(ruleHit.get(r.name) ?? [])].sort().map(short);
        md += `| \`${r.name}\` | ${pts.length ? `${ok}/${pts.length}` : '—'} | ${progs.length === valid.length ? 'tous' : progs.join(', ') || '**aucun**'} |\n`;
    }
    md += `\n## Éléments utilisés par un seul programme\n\n`;
    md += `Si ce programme disparaît, la construction n'est plus testée.\n\n| Règle | Élément | Programme |\n|---|---|---|\n`;
    for (const pt of points) {
        const s = hits.get(key(pt.el));
        if (s?.size === 1) md += `| \`${pt.rule}\` | \`${pt.text}\` | ${short([...s][0])} |\n`;
    }
    md += `\n## Éléments non couverts\n\n`;
    md += missing.length ? missing.map(pt => `- \`${pt.rule}\`, ligne ${pt.line} : \`${pt.text}\``).join('\n') + '\n' : `Aucun.\n`;
    md += `\n## Programmes rejetés (examples/invalid/)\n\n| Programme | Première erreur de Langium |\n|---|---|\n`;
    for (const p of invalid) md += `| \`${p.name}\` | ${(p.error ?? '**accepté**').replace(/\|/g, '\\|')} |\n`;
    fs.writeFileSync(path.join(ROOT, 'docs', 'COVERAGE.md'), md);
    console.log('docs/COVERAGE.md écrit');
}
process.exit(failed ? 1 : 0);
