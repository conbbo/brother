import { createGame, stepGame, chooseUpgrade, buyShopItem, nextWave, experienceRequired, restartRun } from '../../src/game.js';

export async function run() {
  const game = createGame(1, 'ranger', 0, { mode: 'classic' });
  const maxHpBeforeLevel = game.stats.maxHp;
  game.pickups.push({ kind: 'material', x: game.player.x, y: game.player.y, value: 25 });
  game.waveTime = game.duration - 0.01;
  stepGame(game, 0.02, { x: 0, y: 0 });
  const result = {
    xpRequiredLevel1: experienceRequired(1),
    xpRequiredLevel2: experienceRequired(2),
    levelAfter25Xp: game.level,
    remainingXp: game.experience,
    maxHpIncrease: game.stats.maxHp - maxHpBeforeLevel,
    upgradeChoiceCount: game.upgrades.length,
    upgradePhase: game.phase,
  };
  chooseUpgrade(game, 0);
  result.shopPhase = game.phase;
  game.materials = 100;
  game.shop = [{ kind: 'weapon', id: 'pistol', tier: 1, price: 10, sold: false }];
  result.shopPurchaseSucceeded = buyShopItem(game, 0);
  nextWave(game);
  result.nextWave = game.wave;
  result.combatPhase = game.phase;
  game.wave = 20;
  game.duration = 90;
  game.waveTime = 89.99;
  game.spawnQueue = [];
  game.enemies = [];
  stepGame(game, 0.02, { x: 0, y: 0 });
  result.victoryPhase = game.phase;
  const restarted = restartRun(game);
  result.restartWave = restarted.wave;
  result.restartMaterials = restarted.materials;
  result.restartLevel = restarted.level;
  return result;
}
