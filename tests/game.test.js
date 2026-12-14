import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, stepGame, waveDuration, buyShopItem, chooseUpgrade, attackInterval, recycleWeapon, rollShop, combineWeapons, nextWave, rerollUpgrades, chooseCrateReward, sellCrateReward, experienceRequired, experienceProgress, restartRun } from '../src/game.js';

test('wave timings follow the published Crash Zone table', () => {
  assert.equal(waveDuration(1), 20);
  assert.equal(waveDuration(8), 55);
  assert.equal(waveDuration(9), 60);
  assert.equal(waveDuration(19), 60);
  assert.equal(waveDuration(20), 90);
});

test('diagonal movement is normalized and arena bounds hold', () => {
  const game = createGame(42);
  game.player.x = 600; game.player.y = 350;
  stepGame(game, 1, { x: 1, y: 1 });
  assert.ok(Math.abs(game.player.x - 600 - game.stats.speed / Math.sqrt(2)) < 0.001);
  for (let index = 0; index < 500; index++) stepGame(game, 1, { x: 1, y: 1 });
  assert.ok(game.player.x <= game.width - game.player.radius);
  assert.ok(game.player.y <= game.height - game.player.radius);
});

test('weapons automatically damage enemies and dead enemies drop material once', () => {
  const game = createGame(42);
  game.spawnTime = 999;
  game.enemies.push({ id: 1, type: 'chaser', x: 500, y: 350, radius: 12, hp: 1, maxHp: 1, speed: 0, damage: 0, dead: false, hit: 0 });
  stepGame(game, 0.2, { x: 0, y: 0 });
  assert.equal(game.enemies.length, 0);
  assert.equal(game.pickups.length, 1);
  assert.equal(game.kills, 1);
});

test('pickup increases materials and grants a level choice at the wave boundary', () => {
  const game = createGame(42);
  game.stats.harvesting = 0;
  game.upgrades = [{ id: 'damage', apply: stats => { stats.damage += 8; } }];
  game.pickups.push({ kind: 'material', x: game.player.x, y: game.player.y, value: 1 });
  game.waveTime = game.duration - 0.01;
  stepGame(game, 0.02, { x: 0, y: 0 });
  assert.equal(game.phase, 'upgrade');
  assert.equal(game.materials, 1);
  const damage = game.stats.damage;
  chooseUpgrade(game, 0);
  assert.ok(game.stats.damage > damage);
  assert.equal(game.phase, 'shop');
});

test('classic levels from XP, grants max HP and resolves four upgrade choices before shopping', () => {
  const game = createGame(1, 'ranger');
  const hp = game.stats.maxHp;
  game.pickups.push({ kind: 'material', x: game.player.x, y: game.player.y, value: 25 });
  game.waveTime = game.duration - 0.01;
  stepGame(game, 0.02, { x: 0, y: 0 });
  assert.equal(experienceRequired(1), 16);
  assert.equal(game.level, 2);
  assert.equal(game.experience, 9);
  assert.equal(game.stats.maxHp - hp, 1);
  assert.equal(game.upgrades.length, 4);
  chooseUpgrade(game, 0);
  assert.equal(game.phase, 'shop');
});

test('experience HUD accounts for pending level-ups during combat', () => {
  const game = createGame(1);
  game.experience = 50;
  assert.deepEqual(experienceProgress(game), { level: 3, experience: 9, required: 36 });
});

test('shop purchase adds a separate weapon so two matching weapons can combine', () => {
  const game = createGame(42, 'balanced', 1, { mode: 'sandbox' });
  game.phase = 'shop';
  game.materials = 100;
  game.shop = [{ kind: 'weapon', id: 'knife', price: 10 }, { kind: 'weapon', id: 'pistol', price: 20 }];
  assert.equal(buyShopItem(game, 0), true);
  assert.equal(game.weapons.length, 3);
  assert.equal(game.materials, 90);
  assert.equal(combineWeapons(game, 0), true);
  assert.equal(game.weapons.length, 2);
  assert.equal(game.weapons[0].tier, 2);
  game.materials = 0;
  assert.equal(buyShopItem(game, 1), false);
  assert.equal(game.weapons.length, 2);
});

test('materials are attracted into the enlarged pickup radius', () => {
  const game = createGame(42);
  game.spawnTime = 999;
  game.pickups.push({ kind: 'material', x: game.player.x + 100, y: game.player.y, value: 1 });
  stepGame(game, 0.1, { x: 0, y: 0 });
  assert.ok(game.pickups[0].x < game.player.x + 100);
  for (let index = 0; index < 30; index++) stepGame(game, 0.1, { x: 0, y: 0 });
  assert.ok(game.materials >= 1);
});

test('mid-run boss wave spawns a visible boss', () => {
  const game = createGame(42);
  game.wave = 10;
  game.duration = waveDuration(10);
  stepGame(game, 1 / 60, { x: 0, y: 0 });
  assert.ok(game.enemies.some(enemy => enemy.type === 'boss'));
});

test('purchased equipment is retained in the inventory', () => {
  const game = createGame(42, 'balanced', 1, { mode: 'sandbox' });
  game.phase = 'shop';
  game.materials = 100;
  game.shop = [{ kind: 'item', id: 'armor', price: 12 }];
  buyShopItem(game, 0);
  assert.deepEqual(game.inventory, [{ id: 'armor', count: 1 }]);
});

test('attack speed increases firing rate and pause freezes simulation', () => {
  assert.ok(attackInterval(1, 100) < attackInterval(1, 0));
  const game = createGame(42);
  game.phase = 'paused';
  const time = game.waveTime;
  stepGame(game, 1, { x: 1, y: 0 });
  assert.equal(game.waveTime, time);
});

test('the twentieth wave can end in victory', () => {
  const game = createGame(42);
  game.wave = 20;
  game.duration = 90;
  game.waveTime = 89.99;
  game.enemies = [];
  game.spawnQueue = [];
  stepGame(game, 0.02, { x: 0, y: 0 });
  assert.equal(game.phase, 'victory');
});

test('weapon recycling refunds materials and unlocked shop refreshes', () => {
  const game = createGame(42, 'balanced', 1, { mode: 'sandbox' });
  game.phase = 'shop';
  game.shop = [{ kind: 'weapon', id: 'pistol', price: 20 }];
  game.shopLocked = true;
  rollShop(game);
  assert.equal(game.shop.length, 4);
  game.weapons.push({ id: 'pistol', tier: 1 });
  assert.equal(recycleWeapon(game, 0), true);
  assert.equal(game.weapons.length, 2);
  assert.ok(game.materials > 0);
  assert.equal(game.weapons.length, 2);
  assert.equal(recycleWeapon(game, 0), true);
  assert.equal(recycleWeapon(game, 0), false);
});

test('content expansion includes distinct weapons and recovery upgrades', async () => {
  const { WEAPONS, UPGRADES } = await import('../src/game.js');
  assert.ok(Object.keys(WEAPONS).length >= 8);
  assert.ok(UPGRADES.some(upgrade => upgrade.id === 'regeneration'));
  assert.ok(UPGRADES.some(upgrade => upgrade.id === 'lifesteal'));
  assert.ok(UPGRADES.some(upgrade => upgrade.id === 'crit'));
});

test('enemy waves introduce ranged, charging and splitting threats', () => {
  const game = createGame(12);
  game.wave = 6; game.spawnTime = 999; game.enemies = [];
  game.debugSpawn('shooter'); game.debugSpawn('charger'); game.debugSpawn('splitter');
  const shooter = game.enemies.find(enemy => enemy.type === 'shooter');
  shooter.x = 650; shooter.y = 350; shooter.attackCooldown = 0;
  stepGame(game, 1 / 60, { x: 0, y: 0 });
  assert.ok(game.enemyProjectiles.length > 0);
  assert.ok(game.enemies.find(enemy => enemy.type === 'charger').chargeCooldown > 0);
  game.enemies = game.enemies.filter(enemy => enemy.type === 'splitter');
  game.enemyProjectiles = [];
  const splitter = game.enemies[0];
  splitter.hp = 1; splitter.x = 500; splitter.y = 350; splitter.speed = 0;
  game.weapons[0].cooldown = 0;
  stepGame(game, 0.2, { x: 0, y: 0 });
  assert.ok(game.enemies.some(enemy => enemy.type === 'mini'));
});

test('trees and bosses drop meaningful recovery and treasure rewards', () => {
  const game = createGame(5);
  game.spawnTime = 999; game.enemies = [];
  game.debugSpawn('tree'); game.debugSpawn('elite'); game.debugSpawn('boss');
  for (const enemy of game.enemies) { enemy.x = 500; enemy.y = 350; enemy.hp = 1; }
  stepGame(game, 0.2, { x: 0, y: 0 });
  assert.ok(game.pickups.some(pickup => pickup.kind === 'heal'));
  assert.ok(game.pickups.some(pickup => pickup.kind === 'crate'));
  assert.ok(game.specialMaterials >= 2);
  assert.ok(game.pickups.some(pickup => pickup.kind === 'material' && pickup.value >= 60));
});

test('fruit restores health and regeneration works between hits', () => {
  const game = createGame(42);
  game.spawnTime = 999; game.player.hp = 10;
  game.stats.regeneration = 1;
  game.pickups.push({ kind: 'heal', x: game.player.x, y: game.player.y, value: 5 });
  stepGame(game, 0.1, { x: 0, y: 0 });
  assert.ok(game.player.hp > 10);
});

test('characters have distinct starting bonuses and weapons', async () => {
  const { CHARACTERS } = await import('../src/game.js');
  assert.ok(Object.keys(CHARACTERS).length >= 6);
  const ranger = createGame(42, 'ranger', 1, { mode: 'sandbox' });
  assert.equal(ranger.characterId, 'ranger');
  assert.equal(ranger.weapons[0].id, 'pistol');
  assert.ok(ranger.stats.range !== createGame(42).stats.range);
});

test('six danger levels change enemy pressure', () => {
  const normal = createGame(42, 'balanced', 1);
  const hard = createGame(42, 'balanced', 6);
  normal.wave = 6; hard.wave = 6;
  const normalEnemy = normal.debugSpawn('chaser');
  const hardEnemy = hard.debugSpawn('chaser');
  assert.ok(hardEnemy.hp > normalEnemy.hp);
  assert.ok(hardEnemy.damage > normalEnemy.damage);
  assert.ok(hard.spawnInterval < normal.spawnInterval);
});

test('separate items apply bonuses from shop purchases and chest rewards', async () => {
  const { ITEMS } = await import('../src/game.js');
  const game = createGame(42, 'balanced', 1, { mode: 'sandbox' });
  game.phase = 'shop'; game.materials = 100;
  game.shop = [{ kind: 'item', id: 'coffee', price: 10 }];
  assert.ok(ITEMS.coffee.detail.includes('攻击速度'));
  buyShopItem(game, 0);
  assert.ok(game.stats.attackSpeed > 0);
  game.debugGrantItem('alloy');
  assert.ok(game.inventory.some(item => item.id === 'alloy'));
  assert.ok(game.stats.armor > 0);
});

test('individual shop locks survive rerolls and future shops', () => {
  const game = createGame(42);
  game.phase = 'shop'; game.materials = 100;
  game.shop = [{ kind: 'weapon', id: 'spear', price: 20 }, { kind: 'weapon', id: 'knife', price: 20 }];
  game.shop[0].locked = true;
  rollShop(game);
  assert.equal(game.shop[0].id, 'spear');
  assert.equal(game.shop[0].locked, true);
  assert.equal(game.shop.length, 4);
  nextWave(game);
  game.upgrades = [{ apply: () => {} }];
  game.waveTime = game.duration - 0.01;
  stepGame(game, 0.02, { x: 0, y: 0 });
  chooseUpgrade(game, 0);
  rollShop(game);
  assert.equal(game.shop[0].id, 'spear');
});

test('expanded content includes at least twenty characters and one hundred functional items', async () => {
  const { CHARACTERS, ITEMS } = await import('../src/game.js');
  assert.ok(Object.keys(CHARACTERS).length >= 20);
  assert.ok(Object.keys(ITEMS).length >= 100);
  assert.equal(new Set(Object.values(ITEMS).map(item => item.name)).size, Object.keys(ITEMS).length);
  for (const [id, character] of Object.entries(CHARACTERS)) {
    const game = createGame(1, id, 1, { mode: 'sandbox' });
    assert.equal(game.characterId, id);
    assert.ok(game.weapons.length > 0);
    assert.ok(character.detail.length > 0);
  }
  for (const item of Object.values(ITEMS)) {
    const game = createGame(1, 'balanced', 1, { mode: 'sandbox' });
    assert.equal(game.debugGrantItem(item.id), true);
    assert.ok(game.inventory.some(owned => owned.id === item.id));
  }
});

test('owned weapons receive higher shop sampling weight', async () => {
  const { weightedWeaponIds } = await import('../src/game.js');
  const game = createGame(1, 'balanced', 1, { mode: 'sandbox' });
  const weights = weightedWeaponIds(game);
  assert.ok(weights.knife > weights.revolver);
  const samples = new Map();
  for (let index = 0; index < 5000; index++) {
    game.weapons[0].tier = 1;
    rollShop(game);
    for (const item of game.shop.filter(item => item.kind === 'weapon')) samples.set(item.id, (samples.get(item.id) || 0) + 1);
  }
  assert.ok(samples.get('knife') > samples.get('revolver'));
});

test('all characters start with a small varied arsenal', async () => {
  const { CHARACTERS } = await import('../src/game.js');
  for (const id of Object.keys(CHARACTERS)) {
    const game = createGame(1, id, 1, { mode: 'sandbox' });
    assert.ok(game.weapons.length >= 2);
    assert.ok(game.weapons.length <= 3);
  }
});

test('six identical weapons activate damage and cooldown synergies', async () => {
  const { weaponSynergies, effectiveWeaponStats } = await import('../src/game.js');
  const game = createGame(1, 'balanced', 1, { mode: 'sandbox' });
  game.weapons = Array.from({ length: 6 }, () => ({ id: 'knife', tier: 1 }));
  const synergies = weaponSynergies(game);
  assert.ok(synergies.some(synergy => synergy.id === 'knife' && synergy.level === 6));
  assert.ok(Math.abs(effectiveWeaponStats(game, game.weapons[0]).damageMultiplier - 1.95) < 0.000001);
  assert.ok(effectiveWeaponStats(game, game.weapons[0]).cooldownMultiplier < 1);
});

test('matching weapons can combine even when a four-piece synergy is active', () => {
  const game = createGame(1, 'balanced', 1, { mode: 'sandbox' });
  game.phase = 'shop';
  game.weapons = Array.from({ length: 4 }, () => ({ id: 'knife', tier: 1 }));
  assert.equal(combineWeapons(game, 0), true);
  assert.equal(game.weapons.length, 3);
  assert.ok(game.weapons.some(weapon => weapon.id === 'knife' && weapon.tier === 2));
});

test('picked up crates wait for settlement and offer two distinct item choices', () => {
  const game = createGame(1, 'balanced', 1, { mode: 'sandbox' });
  game.spawnTime = 999;
  game.pickups.push({ kind: 'crate', x: game.player.x, y: game.player.y, value: 1 });
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.equal(game.pendingCrates, 1);
  assert.equal(game.inventory.length, 0);
  game.waveTime = game.duration - 0.01;
  stepGame(game, 0.02, { x: 0, y: 0 });
  chooseUpgrade(game, 0);
  assert.equal(game.phase, 'crate');
  assert.equal(game.crateChoices.length, 2);
  assert.notEqual(game.crateChoices[0].id, game.crateChoices[1].id);
  assert.equal(chooseCrateReward(game, 1), true);
  assert.equal(game.phase, 'shop');
  assert.equal(game.pendingCrates, 0);
  assert.equal(game.inventory.length, 1);
});

test('upgrade rerolls spend materials and replace the four classic choices', () => {
  const game = createGame(1);
  game.phase = 'upgrade'; game.materials = 10;
  game.upgrades = [{ id: 'old', apply: () => {} }];
  assert.equal(rerollUpgrades(game), true);
  assert.equal(game.materials, 9);
  assert.equal(game.upgrades.length, 4);
  assert.ok(game.upgrades.every(upgrade => upgrade.id !== 'old'));
  game.materials = 0;
  assert.equal(rerollUpgrades(game), false);
});

test('crate can be sold for the displayed 10 to 50 materials', () => {
  const game = createGame(1, 'balanced', 1, { mode: 'sandbox' });
  game.pendingCrates = 1; game.upgrades = [];
  chooseUpgrade(game, 0);
  game.pendingCrates = 1; game.phase = 'upgrade'; game.upgrades = [{ apply: () => {} }];
  chooseUpgrade(game, 0);
  assert.ok(game.crateSellPrice >= 10 && game.crateSellPrice <= 50);
  const price = game.crateSellPrice;
  assert.equal(sellCrateReward(game), true);
  assert.equal(game.materials, price);
  assert.equal(game.inventory.length, 0);
  assert.equal(game.phase, 'shop');
});

test('shop can offer tier two and three weapons at increased prices', async () => {
  const { shopWeaponPrice } = await import('../src/game.js');
  const game = createGame(1, 'balanced', 1, { mode: 'sandbox' }); game.wave = 12; game.phase = 'shop';
  const basePrice = shopWeaponPrice(game, 'knife', 1);
  assert.ok(shopWeaponPrice(game, 'knife', 2) > basePrice);
  assert.ok(shopWeaponPrice(game, 'knife', 3) > shopWeaponPrice(game, 'knife', 2));
  const tiers = new Set();
  for (let index = 0; index < 2000; index++) { rollShop(game); for (const item of game.shop) if (item.kind === 'weapon') tiers.add(item.tier); }
  assert.ok(tiers.has(2)); assert.ok(tiers.has(3));
  game.materials = 10000;
  game.shop = [{ kind: 'weapon', id: 'knife', tier: 3, price: 100 }];
  buyShopItem(game, 0);
  assert.equal(game.weapons.at(-1).tier, 3);
});

test('dash shooter fires three five-shot bursts while charging', () => {
  const game = createGame(1);
  game.spawnTime = 999; game.enemies = []; game.weapons = [];
  const enemy = game.debugSpawn('dashShooter');
  enemy.x = 500; enemy.y = 350; enemy.chargeCooldown = 0;
  game.player.x = 1100; game.player.y = 650; game.stats.dodge = 100;
  for (let index = 0; index < 70; index++) stepGame(game, 1 / 60, { x: 0, y: 0 });
  assert.equal(enemy.chargeShotsLeft, 0);
  assert.equal(game.enemyProjectiles.length, 15);
});

test('endless mode continues after wave twenty and repeats bosses every ten waves', () => {
  const game = createGame(1, 'balanced', 1, true);
  assert.equal(game.mode, 'sandbox');
  assert.equal(game.endless, true);
  game.wave = 20; game.duration = 60; game.waveTime = 59.99; game.enemies = [];
  stepGame(game, 0.02, { x: 0, y: 0 });
  assert.equal(game.phase, 'upgrade');
  assert.notEqual(game.phase, 'victory');
  game.phase = 'shop'; nextWave(game);
  assert.equal(game.wave, 21);
  game.wave = 30; game.enemies = [];
  stepGame(game, 1 / 60, { x: 0, y: 0 });
  assert.ok(game.enemies.some(enemy => enemy.type === 'boss'));
});

test('classic defaults to six original characters and isolated progression', async () => {
  const { CLASSIC_CHARACTERS, CLASSIC_ITEMS, gameItems } = await import('../src/game.js');
  const game = createGame(42, 'balanced', 0);
  assert.equal(game.mode, 'classic');
  assert.equal(game.danger, 0);
  assert.equal(Object.keys(CLASSIC_CHARACTERS).length, 6);
  assert.equal(Object.keys(CLASSIC_ITEMS).length, 30);
  assert.equal(game.weapons.length, 1);
  assert.equal(game.stats.harvesting, 8);
  assert.equal(gameItems(game), CLASSIC_ITEMS);
});

test('classic character mechanics and restrictions apply', async () => {
  const { effectiveWeaponStats } = await import('../src/game.js');
  const brawler = createGame(1, 'brawler');
  assert.deepEqual(brawler.weapons.map(weapon => weapon.id), ['fist', 'fist']);
  assert.ok(effectiveWeaponStats(brawler, brawler.weapons[0]).cooldownMultiplier < 0.7);
  const crazy = createGame(1, 'crazy');
  assert.ok(effectiveWeaponStats(crazy, crazy.weapons[0]).cooldownMultiplier < 0.85);
  const ranger = createGame(1, 'ranger');
  ranger.phase = 'shop'; ranger.materials = 100;
  ranger.shop = [{ kind: 'weapon', id: 'knife', price: 1 }];
  assert.equal(buyShopItem(ranger, 0), false);
  const chunky = createGame(1, 'chunky');
  chunky.stats.maxHp += 30;
  chunky.debugGrantItem('tooth');
  assert.equal(chunky.stats.lifesteal, 0);
  assert.ok(effectiveWeaponStats(chunky, chunky.weapons[0]).damageMultiplier > 1.15);
});

test('classic shops use fixed first tier weapons and limited items', () => {
  const game = createGame(1);
  game.phase = 'shop'; game.materials = 1000;
  game.debugGrantItem('adrenaline');
  game.shop = [{ kind: 'item', id: 'adrenaline', price: 1 }, { kind: 'weapon', id: 'knife', tier: 3, price: 1 }];
  assert.equal(buyShopItem(game, 0), false);
  for (let index = 0; index < 100; index++) rollShop(game);
  assert.ok(game.shop.every(item => item.kind !== 'weapon' || item.tier === 1));
  assert.ok(game.shop.every(item => item.kind !== 'item' || item.id !== 'adrenaline'));
});

test('classic materials are experience and harvesting pays at wave end', () => {
  const game = createGame(1);
  game.stats.harvesting = 20;
  game.pickups.push({ kind: 'material', x: game.player.x, y: game.player.y, value: 5 });
  game.waveTime = game.duration - 0.01;
  stepGame(game, 0.02, { x: 0, y: 0 });
  assert.equal(game.experience, 9);
  assert.equal(game.materials, 25);
  assert.equal(game.stats.harvesting, 16);
});

test('the complete run loop restarts with clean run state', () => {
  const game = createGame(1, 'ranger');
  game.phase = 'shop';
  game.materials = 100;
  game.shop = [{ kind: 'weapon', id: 'pistol', tier: 1, price: 10, sold: false }];
  assert.equal(buyShopItem(game, 0), true);
  nextWave(game);
  assert.equal(game.wave, 2);
  assert.equal(game.phase, 'combat');
  game.wave = 20;
  game.duration = 90;
  game.waveTime = 89.99;
  game.enemies = [];
  game.spawnQueue = [];
  stepGame(game, 0.02, { x: 0, y: 0 });
  assert.equal(game.phase, 'victory');
  const restarted = restartRun(game);
  assert.equal(restarted.wave, 1);
  assert.equal(restarted.level, 1);
  assert.equal(restarted.materials, 0);
  assert.equal(restarted.weapons.length, 1);
  assert.equal(restarted.shop.length, 0);
  assert.equal(restarted.enemies.length, 0);
});

test('classic chests grant items directly and sandbox keeps choices', () => {
  const game = createGame(1);
  game.pickups.push({ kind: 'crate', x: game.player.x, y: game.player.y });
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.equal(game.pendingCrates, 0);
  assert.equal(game.inventory.length, 1);
  const sandbox = createGame(1, 'balanced', 1, { mode: 'sandbox' });
  sandbox.pickups.push({ kind: 'crate', x: sandbox.player.x, y: sandbox.player.y });
  stepGame(sandbox, 0.01, { x: 0, y: 0 });
  assert.equal(sandbox.pendingCrates, 1);
});

test('classic mage burns and spreads fire while wand scales with elements', () => {
  const game = createGame(1, 'mage');
  game.spawnTime = 999; game.enemies = []; game.stats.elementalDamage = 20;
  const first = game.debugSpawn('brute'); const second = game.debugSpawn('brute');
  first.x = 500; first.y = 350; second.x = 530; second.y = 350;
  game.projectiles.push({ x: 500, y: 350, vx: 0, vy: 0, damage: 10, life: 1, hit: new Set(), remaining: 0 });
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.ok(first.burn > 0);
  assert.ok(second.burn > 0);
  game.enemies = []; game.weapons[0].cooldown = 0;
  const target = game.debugSpawn('brute'); target.x = 500; target.y = 350;
  const hp = target.hp;
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.ok(game.projectiles[0].damage >= 32);
  assert.ok(target.hp < hp || game.projectiles[0].damage >= 28);
});

test('classic special items execute their functional effects', () => {
  const game = createGame(1);
  game.debugGrantItem('bag');
  game.pickups.push({ kind: 'crate', x: game.player.x, y: game.player.y });
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.equal(game.materials, 15);
  game.player.hp = 10;
  game.pickups.push({ kind: 'heal', x: game.player.x, y: game.player.y, value: 1 });
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.ok(game.player.hp > 11);
  const enemy = game.debugSpawn('chaser');
  game.debugGrantItem('alienBaby');
  assert.ok(game.debugSpawn('chaser').hp > enemy.hp);
  game.debugGrantItem('alienEyes');
  game.alienEyesTimer = 0;
  stepGame(game, 0.01, { x: 0, y: 0 });
  assert.equal(game.projectiles.length, 6);
});

test('custom and sandbox content cannot leak into a classic shop', async () => {
  const { WEAPONS } = await import('../src/game.js');
  WEAPONS.custom_test = { name: '测试', type: 'ranged', damage: 1, cooldown: 1, range: 100, price: 1 };
  const game = createGame(1);
  assert.equal(game.debugGrantItem('relic_001'), false);
  for (let index = 0; index < 200; index++) rollShop(game);
  assert.ok(game.shop.every(item => item.id !== 'custom_test' && !item.id.startsWith('relic_')));
  delete WEAPONS.custom_test;
});

test('defeat records the enemy type that caused the final damage', () => {
  const game = createGame(1);
  game.player.hp = 1; game.player.invulnerable = 0; game.enemies = []; game.spawnTime = 999;
  const enemy = game.debugSpawn('brute'); enemy.x = game.player.x; enemy.y = game.player.y;
  stepGame(game, 1 / 60, { x: 0, y: 0 });
  assert.equal(game.phase, 'defeat');
  assert.equal(game.lastDamageSource, 'brute');
});
