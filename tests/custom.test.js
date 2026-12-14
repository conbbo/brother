import test from 'node:test';
import assert from 'node:assert/strict';
import { makeCustomItem, makeCustomCharacter } from '../src/custom.js';
test('custom items apply positive and negative stat bonuses', () => {
  const game = { player: { hp: 30 }, stats: { maxHp: 40, damage: 0, armor: 2, speed: 300 } };
  makeCustomItem({ id:'test', name:'测试', bonuses:{ maxHp:20, damage:15, armor:-1, speed:-10 }, detail:'' }).apply(game.stats, game);
  assert.equal(game.stats.maxHp, 60); assert.equal(game.stats.damage, 15); assert.equal(game.stats.armor, 1); assert.equal(game.stats.speed, 270);
});
test('custom characters expose selected arsenal and special mechanics', () => {
  const character = makeCustomCharacter({ id:'test', name:'测试', stats:{ maxHp:100 }, weapons:['knife','pistol'], special:'rich' });
  const game = { player: {}, stats: { maxHp:40, damage:0, attackSpeed:0, armor:0, regeneration:0, speed:300, crit:0, dodge:0, pickupRange:100 }, materials:0 };
  character.apply(game.stats, game);
  assert.deepEqual(character.startingWeapons, ['knife','pistol']); assert.equal(game.stats.maxHp, 140); assert.equal(game.player.hp, 140); assert.equal(game.materials, 200);
});

test('custom items retain their configured shop price', () => {
  const item = makeCustomItem({ id:'priced', name:'定价道具', price:37, bonuses:{}, detail:'' });
  assert.equal(item.price, 37);
  assert.equal(item.custom, true);
});
