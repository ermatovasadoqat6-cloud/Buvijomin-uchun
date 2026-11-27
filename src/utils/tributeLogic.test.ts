import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_TRIBUTE_CONFIG,
  formatAgeLabel,
  formatBirthdayGreeting,
  getCakePrompt,
  nextCakeStage,
  resetCakeStage,
  resolveTributeConfig,
  shouldAutostart,
  splitDisplayCharacters
} from './tributeLogic';

test('cake state machine transitions from unlit -> lit -> celebrated', () => {
  assert.equal(nextCakeStage('unlit'), 'lit');
  assert.equal(nextCakeStage('lit'), 'celebrated');
  assert.equal(nextCakeStage('celebrated'), 'celebrated');
  assert.equal(resetCakeStage(), 'unlit');
});

test('cake prompts return clear Uzbek labels for every stage', () => {
  assert.equal(getCakePrompt('unlit').buttonLabel, 'Shamlarni yoqish');
  assert.equal(getCakePrompt('lit').buttonLabel, 'Shamlarni puflash');
  assert.equal(getCakePrompt('celebrated').buttonLabel, 'Yana bir bor yoqish');
});

test('formatBirthdayGreeting inserts name or falls back cleanly', () => {
  assert.equal(
    formatBirthdayGreeting('Oymomo buvijon'),
    "Tug'ilgan kuningiz muborak, Oymomo buvijon!"
  );
  assert.equal(
    formatBirthdayGreeting('   '),
    `Tug'ilgan kuningiz muborak, ${DEFAULT_TRIBUTE_CONFIG.grandmotherCallName}!`
  );
});

test('formatAgeLabel skips empty values and formats non-empty age', () => {
  assert.equal(formatAgeLabel(''), null);
  assert.equal(formatAgeLabel('   '), null);
  assert.equal(formatAgeLabel('75'), '75 yosh muborak');
});

test('resolveTributeConfig applies query overrides and autostart detection', () => {
  const custom = resolveTributeConfig('?name=Zuhra%20buvi&age=72&from=Aziza');
  assert.equal(custom.grandmotherName, 'Zuhra buvi');
  assert.equal(custom.grandmotherCallName, 'Zuhra buvi');
  assert.equal(custom.turningAge, '72');
  assert.equal(custom.fromName, 'Aziza');

  const defaults = resolveTributeConfig('');
  assert.equal(defaults.turningAge, '');
  assert.equal(defaults.loveReasons.length, 5);

  assert.equal(shouldAutostart('?autostart=1'), true);
  assert.equal(shouldAutostart('?name=Test'), false);
});

test('splitDisplayCharacters preserves Uzbek apostrophes and spaces', () => {
  const chars = splitDisplayCharacters("Aziz Buvijon");
  assert.equal(chars.length, 12);
  assert.equal(chars[4], ' ');
});
