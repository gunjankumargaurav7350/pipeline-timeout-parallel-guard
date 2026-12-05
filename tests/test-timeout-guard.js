const assert = require('assert');
const { validateWorkflowTimeouts } = require('../scripts/check-yaml-timeouts');

assert.strictEqual(validateWorkflowTimeouts('jobs:\n  build:\n    runs-on: ubuntu-latest').compliant, false);
assert.strictEqual(validateWorkflowTimeouts('jobs:\n  build:\n    timeout-minutes: 120').compliant, false);
assert.strictEqual(validateWorkflowTimeouts('jobs:\n  build:\n    timeout-minutes: 15').compliant, true);
console.log('[PASS] Parallel job timeout guard tests passed.');
