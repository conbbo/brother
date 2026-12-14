import { createGame, stepGame, WEAPONS, buyShopItem, chooseUpgrade, combineWeapons, nextWave } from '../../src/game.js';
import { attackInterval } from '../../src/game.js';

export function run() {
  const game = createGame(1, 'balanced', 0);
  const startingHp = game.stats.maxHp;
  for (let tick = 0; tick < 1200 && game.phase === 'combat'; tick++) {
    stepGame(game, 1 / 60, { x: Math.sin(tick / 100), y: Math.cos(tick / 100) });
  }
  const firstWavePhase = game.phase;
  const firstWaveMaterials = game.materials;
  chooseUpgrade(game, 0);
  const shopIndex = game.shop.findIndex(item => item.kind === 'weapon' && item.id === game.weapons[0].id && game.materials >= item.price);
  const bought = shopIndex >= 0 && buyShopItem(game, shopIndex);
  const combined = bought && combineWeapons(game, game.weapons.findIndex(weapon => weapon.id === 'knife'));
  nextWave(game);
  for (let tick = 0; tick < 1800 && game.phase === 'combat'; tick++) {
    stepGame(game, 1 / 60, { x: Math.sin(tick / 100), y: Math.cos(tick / 100) });
  }
  return {
    tier1PistolBaseCooldownSeconds: attackInterval(WEAPONS.pistol.cooldown, 0),
    firstWavePhase,
    firstWaveAffordsGuaranteedWeapon: shopIndex >= 0,
    firstShopWeaponCombined: combined,
    secondWavePhase: game.phase,
    startingHp,
  };
}
