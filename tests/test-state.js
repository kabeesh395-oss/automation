import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const testStateDir = mkdtempSync(join(tmpdir(), 'jarvis-test-state-'));
process.env.JARVIS_STATE_DIR = testStateDir;

process.on('exit', () => {
  rmSync(testStateDir, { recursive: true, force: true });
});
