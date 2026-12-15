import test from 'node:test';
import assert from 'node:assert/strict';
import { getLiveBusinessStatus } from './businessHours';

test('Prazeres/Piedade is open on weekdays between 06:00 and 21:59 Sao Paulo time', () => {
  // 2026-12-14 is Monday. 09:00 UTC = 06:00 BRT (UTC-3)
  const monOpen = new Date('2026-12-14T09:00:00.000Z');
  const status = getLiveBusinessStatus(monOpen, 'prazeres');
  assert.equal(status.isOpen, true);
  assert.equal(status.label, 'Aberto agora');
  assert.equal(status.timeFormatted, '06:00');

  // Wednesday 21:59 BRT = Thursday 00:59 UTC
  const wedLateOpen = new Date('2026-12-17T00:59:00.000Z');
  assert.equal(getLiveBusinessStatus(wedLateOpen, 'prazeres').isOpen, true);
});

test('Prazeres/Piedade is closed before 06:00, from 22:00 onward, and on weekends', () => {
  // Monday 05:59 BRT = 08:59 UTC
  assert.equal(getLiveBusinessStatus(new Date('2026-12-14T08:59:00.000Z')).isOpen, false);
  // Monday 22:00 BRT = Tuesday 01:00 UTC
  assert.equal(getLiveBusinessStatus(new Date('2026-12-15T01:00:00.000Z')).isOpen, false);
  // Saturday 10:00 BRT = 13:00 UTC
  const sat = getLiveBusinessStatus(new Date('2026-12-19T13:00:00.000Z'));
  assert.equal(sat.isOpen, false);
  assert.equal(sat.label, 'Fechado agora');
  // Sunday 15:00 BRT = 18:00 UTC
  assert.equal(getLiveBusinessStatus(new Date('2026-12-20T18:00:00.000Z')).isOpen, false);
});

test('IPSEP unit follows exact class windows in America/Sao_Paulo', () => {
  // Tuesday 06:45 BRT = 09:45 UTC -> open
  assert.equal(getLiveBusinessStatus(new Date('2026-12-15T09:45:00.000Z'), 'ipsep').isOpen, true);
  // Tuesday 14:00 BRT = 17:00 UTC -> closed
  assert.equal(getLiveBusinessStatus(new Date('2026-12-15T17:00:00.000Z'), 'ipsep').isOpen, false);
  // Friday 10:45 BRT = 13:45 UTC -> open
  assert.equal(getLiveBusinessStatus(new Date('2026-12-18T13:45:00.000Z'), 'ipsep').isOpen, true);
  // Friday 18:30 BRT = 21:30 UTC -> closed (IPSEP Friday only has 10:30-11:30)
  assert.equal(getLiveBusinessStatus(new Date('2026-12-18T21:30:00.000Z'), 'ipsep').isOpen, false);
});
