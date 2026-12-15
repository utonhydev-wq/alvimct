import test from 'node:test';
import assert from 'node:assert/strict';
import { getAssistantReply } from './chatAssistant';

test('assistant answers Wellhub query accurately with Basic+ and Prazeres/Piedade', () => {
  const reply = getAssistantReply('Vocês aceitam Wellhub?');
  assert.match(reply.text, /Basic\+/i);
  assert.match(reply.text, /Prazeres \/ Piedade/i);
  assert.ok(reply.whatsappUrl?.startsWith('https://wa.me/5581991899972?text='));
});

test('assistant answers IPSEP plans with real pricing and Cajueiro Seco bonus access', () => {
  const reply = getAssistantReply('Qual o valor dos planos no IPSEP?');
  assert.match(reply.text, /R\$ 120,00/);
  assert.match(reply.text, /Cajueiro Seco/);
  assert.match(reply.text, /R\$ 25,00/);
});

test('assistant answers live open/closed query using injected America/Sao_Paulo clock', () => {
  // Monday 10:00 BRT = 13:00 UTC -> Prazeres open
  const openReply = getAssistantReply('Está aberto agora?', new Date('2026-12-14T13:00:00.000Z'));
  assert.match(openReply.text, /Aberto agora/);

  // Sunday 14:00 BRT = 17:00 UTC -> Closed
  const closedReply = getAssistantReply('Está aberto agora?', new Date('2026-12-20T17:00:00.000Z'));
  assert.match(closedReply.text, /Fechado agora/);
});

test('assistant answers family and multi-modality discount rules accurately', () => {
  const reply = getAssistantReply('Tem desconto para família?');
  assert.match(reply.text, /10%/);
  assert.match(reply.text, /15%/);
  assert.match(reply.text, /5%/);
  assert.match(reply.text, /mais vantajoso/i);
});
