import test from 'node:test';
import assert from 'node:assert/strict';
import { filterScheduleClasses, normalizeText } from './scheduleFilter';

test('normalizeText strips Portuguese accents and lowercases', () => {
  assert.equal(normalizeText('Judô Terça Máximo João'), 'judo terca maximo joao');
});

test('filterScheduleClasses returns all 8 classes for Prazeres and 5 for IPSEP by default', () => {
  assert.equal(filterScheduleClasses('prazeres', '', 'all').length, 8);
  assert.equal(filterScheduleClasses('ipsep', '', 'all').length, 5);
});

test('filterScheduleClasses supports accent-insensitive search by professor, modality, and day', () => {
  const maximoClasses = filterScheduleClasses('prazeres', 'maximo', 'all');
  assert.equal(maximoClasses.length, 1);
  assert.equal(maximoClasses[0].time, '19:30 às 20:30');

  const judoClasses = filterScheduleClasses('prazeres', 'judo', 'all');
  assert.equal(judoClasses.length, 1);
  assert.equal(judoClasses[0].instructor, 'Prof. Paulo');

  const joaoPedroIpsep = filterScheduleClasses('ipsep', 'joao pedro', 'all');
  assert.equal(joaoPedroIpsep.length, 1);
  assert.equal(joaoPedroIpsep[0].days, 'Seg / Qua');

  const tercaPrazeres = filterScheduleClasses('prazeres', 'terca', 'all');
  assert.equal(tercaPrazeres.length, 3);
});

test('filterScheduleClasses applies circular category/period filters accurately', () => {
  assert.equal(filterScheduleClasses('prazeres', '', 'Jiu-Jitsu').length, 3);
  assert.equal(filterScheduleClasses('prazeres', '', 'Kids').length, 2);
  assert.equal(filterScheduleClasses('prazeres', '', 'Jiu-Jitsu Feminino').length, 1);
  assert.equal(filterScheduleClasses('ipsep', '', 'Manhã').length, 2);
  assert.equal(filterScheduleClasses('ipsep', '', 'Noite').length, 3);
});
