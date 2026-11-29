import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('worker/index.html', 'utf8');
const handler = readFileSync('worker/handler.js', 'utf8');
new Function(html.split('<script>')[1].split('</script>')[0]);
mkdirSync('dist/server', { recursive: true });
mkdirSync('dist/.openai', { recursive: true });
writeFileSync('dist/server/index.js', 'const html = ' + JSON.stringify(html) + ';\n' + handler);
copyFileSync('.openai/hosting.json', 'dist/.openai/hosting.json');
