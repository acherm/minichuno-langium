// Le même contrôle que dans le playground Langium, sur tout le dépôt : la grammaire est
// interprétée par `createServicesForGrammar`, sans code généré.
//
//   node tools/check.mjs                  examples/*/program.chuno doivent être acceptés,
//                                         examples/invalid/*.chuno rejetés,
//                                         examples/flagged/*.chuno acceptés (à tort)
//   node tools/check.mjs fichier…         analyse ces fichiers et affiche les erreurs
//   node tools/check.mjs --ast fichier…   affiche aussi l'AST
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServicesForGrammar } from 'langium/grammar';
import { URI } from 'langium';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const files = args.filter(a => !a.startsWith('--'));

const grammar = fs.readFileSync(path.join(ROOT, 'lang', 'minichuno.langium'), 'utf8');
const services = await createServicesForGrammar({ grammar });

let n = 0;
async function parse(file) {
    const uri = URI.parse(`memory:/f${n++}${services.LanguageMetaData.fileExtensions[0]}`);
    const doc = services.shared.workspace.LangiumDocumentFactory.fromString(fs.readFileSync(file, 'utf8'), uri);
    await services.shared.workspace.DocumentBuilder.build([doc], { validation: true });
    services.shared.workspace.IndexManager.remove(uri);      // un fichier ne voit pas les noms d'un autre
    const errors = (doc.diagnostics ?? []).filter(d => d.severity === 1)
        .map(d => `${d.range.start.line + 1}:${d.range.start.character + 1} ${d.message.split('\n')[0]}`);
    return { doc, errors };
}

if (files.length) {
    for (const file of files) {
        const { doc, errors } = await parse(file);
        console.log(`${errors.length ? 'KO' : 'OK'} ${file}`);
        errors.forEach(e => console.log('   ' + e));
        if (args.includes('--ast')) console.log(services.serializer.JsonSerializer.serialize(doc.parseResult.value, { space: 2 }));
    }
    process.exit(0);
}

const examples = path.join(ROOT, 'examples');
const chuno = dir => fs.readdirSync(path.join(examples, dir)).filter(f => f.endsWith('.chuno')).sort()
    .map(f => path.join(examples, dir, f));
const valid = fs.readdirSync(examples).filter(d => d.startsWith('example_')).sort()
    .map(d => path.join(examples, d, 'program.chuno'));

let failed = 0;
async function expect(title, list, accepted) {
    console.log(title);
    for (const file of list) {
        const { errors } = await parse(file);
        const ok = (errors.length === 0) === accepted;
        if (!ok) failed++;
        console.log(`  ${ok ? 'OK' : 'KO'} ${path.relative(examples, file)}` + (errors.length ? `   ${errors[0]}` : ''));
    }
}
await expect('Programmes acceptés', valid, true);
await expect('Programmes rejetés', chuno('invalid'), false);
await expect('Programmes acceptés à tort (il faudra un validateur)', chuno('flagged'), true);
process.exit(failed ? 1 : 0);
