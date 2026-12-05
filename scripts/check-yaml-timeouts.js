#!/usr/bin/env node
const fs = require('fs');

function validateWorkflowTimeouts(yamlContent, maxAllowedMinutes = 60) {
  const matches = [...yamlContent.matchAll(/timeout-minutes:\s*(\d+)/g)];
  if (matches.length === 0) {
    return { compliant: false, reason: 'Missing explicit timeout-minutes on job (GitHub default 360m risks parallel queue exhaustion).' };
  }
  const values = matches.map((m) => Number(m[1]));
  const tooHigh = values.filter((v) => v > maxAllowedMinutes);
  if (tooHigh.length > 0) {
    return { compliant: false, reason: `Timeout(s) ${tooHigh.join(',')}m exceed policy cap of ${maxAllowedMinutes}m.` };
  }
  return { compliant: true, timeoutsMinutes: values };
}

if (require.main === module) {
  const file = process.argv[2] || '.github/workflows/timeout-guard.yml';
  const res = validateWorkflowTimeouts(fs.readFileSync(file, 'utf8'), 60);
  console.log(JSON.stringify(res, null, 2));
  if (!res.compliant) process.exit(1);
}

module.exports = { validateWorkflowTimeouts };
