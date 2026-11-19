import test from 'node:test';
import assert from 'node:assert/strict';
import { assessSlopeRisk } from '../app.js';

test('returns BAIXO when no signals', () => {
  assert.equal(assessSlopeRisk([]).level, 'BAIXO');
});

test('returns CRITICO when agua-barrenta is present', () => {
  assert.equal(assessSlopeRisk(['agua-barrenta']).level, 'CRÍTICO');
});

test('returns ATENCAO for moderate score', () => {
  assert.equal(assessSlopeRisk(['rachadura']).level, 'ATENÇÃO');
});
