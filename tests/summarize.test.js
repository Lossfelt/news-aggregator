import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

test('oppsummering delt i flere deler slås sammen', async (t) => {
  const { handler } = require('../functions/summarize.js');
  process.env.GEMINI_API_KEY = 'test';
  t.after(() => delete process.env.GEMINI_API_KEY);
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    candidates: [{ content: { parts: [{ text: 'tanke', thought: true }, { text: 'Første ' }, { text: 'andre' }] } }],
  }));

  const response = await handler({ httpMethod: 'POST', body: JSON.stringify({ text: 'x' }) });

  assert.equal(JSON.parse(response.body).summary, 'Første andre');
});
