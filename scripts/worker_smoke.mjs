import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

await import('./worker.js');
const core = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const ass = '@dan-uni/dan-any-ext-ass';
if (core.dependencies?.[ass] || core.optionalDependencies?.[ass]) {
  const { convertDanAny } = await import('./utils/dan-any.js');
  const { data } = await convertDanAny({
    comments: [{ p: '1.05,1,16777215,test', m: 'ASS smoke' }],
  }, 'ass');
  assert.match(data, /^Dialogue: [^,]*,0:00:01\.05,.*ASS smoke/m);
}
process.exit(0);
