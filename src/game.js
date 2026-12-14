import { createExpandedItems } from './items.js';
import { CLASSIC_CHARACTERS, CLASSIC_ITEMS, applyStats } from './classic.js';
export { CLASSIC_CHARACTERS, CLASSIC_ITEMS };

export const WEAPONS = {
  knife: { name: '小刀', icon: '🗡️', type: 'melee', damage: 8, cooldown: 0.8, range: 135, price: 15, color: '#b9f5df' },
  fist: { name: '拳套', icon: '🥊', type: 'melee', damage: 10, cooldown: 0.7, range: 105, price: 15, color: '#f1c89b', category: 'unarmed', arc: 1.5 },
  spear: { name: '长矛', icon: '🔱', type: 'melee', damage: 18, cooldown: 1.35, range: 205, price: 30, color: '#e2d6a5', arc: 0.42 },
  axe: { name: '战斧', icon: '🪓', type: 'melee', damage: 25, cooldown: 1.55, range: 150, price: 38, color: '#f3ad83', arc: 1.7 },
  pistol: { name: '手枪', icon: '🔫', type: 'ranged', damage: 16, cooldown: 1.2, range: 450, price: 22, color: '#ffe59a', pierce: 1 },
  smg: { name: '冲锋枪', icon: '💥', type: 'ranged', damage: 5, cooldown: 0.18, range: 380, price: 35, color: '#ffb68c' },
  shotgun: { name: '霰弹枪', icon: '💨', type: 'ranged', damage: 9, cooldown: 1.25, range: 310, price: 45, color: '#efc78c', pellets: 5 },
  revolver: { name: '左轮', icon: '🔫', type: 'ranged', damage: 42, cooldown: 1.65, range: 520, price: 52, color: '#f4e2b1', pierce: 2 },
  wand: { name: '闪电法杖', icon: '⚡', type: 'ranged', damage: 14, cooldown: 0.9, range: 410, price: 48, color: '#b8c7ff', chain: 2 },
  flamethrower: { name: '火焰喷射器', icon: '🔥', type: 'ranged', damage: 5, cooldown: 0.16, range: 245, price: 58, color: '#ff956a', burn: 3 },
};

export const UPGRADES = [
  { id: 'damage', name: '重型弹药', icon: '💢', detail: '+10% 伤害', apply: stats => { stats.damage += 10; } },
  { id: 'speed', name: '轻装上阵', icon: '👟', detail: '+8% 速度', apply: stats => { stats.speedStat += 8; stats.speed = 300 * (1 + stats.speedStat / 100); } },
  { id: 'hp', name: '蛋白质', icon: '❤️', detail: '+8 最大生命，并回复 8', apply: (stats, game) => { stats.maxHp += 8; game.player.hp = Math.min(stats.maxHp, game.player.hp + 8); } },
  { id: 'attackSpeed', name: '快速双手', icon: '⚡', detail: '+12% 攻击速度', apply: stats => { stats.attackSpeed += 12; } },
  { id: 'armor', name: '硬壳', icon: '🛡️', detail: '+3 护甲', apply: stats => { stats.armor += 3; } },
  { id: 'range', name: '鹰眼', icon: '👁️', detail: '+35 范围', apply: stats => { stats.range += 35; } },
  { id: 'crit', name: '精准镜片', icon: '🎯', detail: '+10% 暴击率', apply: stats => { stats.crit += 10; } },
  { id: 'dodge', name: '幽灵披风', icon: '🌀', detail: '+8% 闪避率', apply: stats => { stats.dodge = Math.min(60, stats.dodge + 8); } },
  { id: 'regeneration', name: '再生组织', icon: '🌱', detail: '+2 生命再生/秒', apply: stats => { stats.regeneration += 2; } },
  { id: 'lifesteal', name: '吸血鬼之牙', icon: '🩸', detail: '+4% 生命窃取', apply: stats => { stats.lifesteal += 4; } },
  { id: 'harvesting', name: '丰收背包', icon: '🎒', detail: '+12 收获，材料价值提升', apply: stats => { stats.harvesting += 12; } },
  { id: 'magnet', name: '磁性土豆', icon: '🧲', detail: '+70 拾取范围', apply: stats => { stats.pickupRange += 70; } },
  { id: 'lightning', name: '雷云印记', icon: '🌩️', detail: '每4秒落雷，伤害附近敌人', apply: (stats, game) => { game.playerMechanics.lightning = Math.min(2, game.playerMechanics.lightning + 1); } },
  { id: 'barrier', name: '能量屏障', icon: '🔵', detail: '每8秒获得一次免伤护盾', apply: (stats, game) => { game.playerMechanics.barrier = true; game.player.shield = 1; } },
  { id: 'dash', name: '相位冲刺', icon: '💨', detail: 'Shift冲刺，期间无敌，3秒冷却', apply: (stats, game) => { game.playerMechanics.dash = true; } },
];

export const ENEMIES = {
  chaser: { hp: 12, speed: 135, damage: 5, radius: 13 },
  brute: { hp: 85, speed: 70, damage: 12, radius: 25 },
  charger: { hp: 40, speed: 100, damage: 13, radius: 18 },
  dashShooter: { hp: 58, speed: 108, damage: 11, radius: 19 },
  shooter: { hp: 32, speed: 90, damage: 8, radius: 17 },
  splitter: { hp: 46, speed: 115, damage: 7, radius: 20 },
  mini: { hp: 9, speed: 180, damage: 4, radius: 9 },
  elite: { hp: 320, speed: 95, damage: 15, radius: 30 },
  tree: { hp: 65, speed: 0, damage: 0, radius: 25 },
  boss: { hp: 1600, speed: 85, damage: 20, radius: 45 },
  bomber: { hp: 34, speed: 155, damage: 22, radius: 16 },
  healer: { hp: 60, speed: 85, damage: 6, radius: 18 },
  guardian: { hp: 110, speed: 72, damage: 10, radius: 22 },
  teleporter: { hp: 50, speed: 95, damage: 12, radius: 17 },
};

export const CHARACTERS = {
  balanced: { name: '全能者', icon: '🥔', detail: '+5 生命 · +5% 速度 · +5 收获', weapon: 'knife', apply: (stats, game) => { stats.maxHp += 5; stats.speedStat += 5; stats.speed *= 1.05; stats.harvesting += 5; game.player.hp = stats.maxHp; } },
  brawler: { name: '斗士', icon: '👊', detail: '+15 生命 · +15% 伤害 · -10% 速度', weapon: 'axe', apply: (stats, game) => { stats.maxHp += 15; stats.damage += 15; stats.speedStat -= 10; stats.speed *= 0.9; game.player.hp = stats.maxHp; } },
  ranger: { name: '游侠', icon: '🏹', detail: '+10% 伤害 · +80 范围 · -5 生命', weapon: 'pistol', apply: (stats, game) => { stats.damage += 10; stats.range += 80; stats.maxHp -= 5; game.player.hp = stats.maxHp; } },
  mage: { name: '法师', icon: '🔮', detail: '+20% 攻速 · +2 再生 · -10 生命', weapon: 'wand', apply: (stats, game) => { stats.attackSpeed += 20; stats.regeneration += 2; stats.maxHp -= 10; game.player.hp = stats.maxHp; } },
  speedy: { name: '疾行者', icon: '💨', detail: '+30% 速度 · +12% 闪避 · -10% 伤害', weapon: 'smg', apply: stats => { stats.speedStat += 30; stats.speed *= 1.3; stats.dodge += 12; stats.damage -= 10; } },
  saver: { name: '储蓄者', icon: '💰', detail: '+25 收获 · +80 起始材料 · +5 护甲', weapon: 'spear', apply: (stats, game) => { stats.harvesting += 25; stats.armor += 5; game.materials += 80; } },
  lucky: { name: '幸运儿', icon: '🍀', detail: '+15% 暴击 · +10 收获 · -5 生命', weapon: 'revolver', apply: (stats, game) => { stats.crit += 15; stats.harvesting += 10; stats.maxHp -= 5; game.player.hp = stats.maxHp; } },
  mutant: { name: '变异体', icon: '🧬', detail: '+20 生命 · +1 再生 · -8% 攻速', weapon: 'knife', apply: (stats, game) => { stats.maxHp += 20; stats.regeneration += 1; stats.attackSpeed -= 8; game.player.hp = stats.maxHp; } },
  generalist: { name: '多面手', icon: '🎭', detail: '+6% 伤害 · +6% 攻速 · +6% 闪避', weapon: 'pistol', apply: stats => { stats.damage += 6; stats.attackSpeed += 6; stats.dodge += 6; } },
  loud: { name: '大嗓门', icon: '📣', detail: '+30% 伤害 · +10 护甲 · -15% 速度', weapon: 'shotgun', apply: stats => { stats.damage += 30; stats.armor += 10; stats.speed *= 0.85; } },
  multitasker: { name: '多面武器手', icon: '🤹', detail: '+20% 攻速 · +35 范围 · -8% 伤害', weapon: 'smg', apply: stats => { stats.attackSpeed += 20; stats.range += 35; stats.damage -= 8; } },
  wildling: { name: '野人', icon: '🪵', detail: '+12 生命 · +12% 伤害 · -10 范围', weapon: 'spear', apply: (stats, game) => { stats.maxHp += 12; stats.damage += 12; stats.range -= 10; game.player.hp = stats.maxHp; } },
  gladiator: { name: '角斗士', icon: '⚔️', detail: '+25% 攻速 · +8% 暴击 · -5 护甲', weapon: 'axe', apply: stats => { stats.attackSpeed += 25; stats.crit += 8; stats.armor -= 5; } },
  sick: { name: '病人', icon: '🤒', detail: '+5 生命再生/秒 · -15% 伤害', weapon: 'wand', apply: stats => { stats.regeneration += 5; stats.damage -= 15; } },
  farmer: { name: '农夫', icon: '🌾', detail: '+45 收获 · +100 拾取范围 · -10% 攻速', weapon: 'spear', apply: stats => { stats.harvesting += 45; stats.pickupRange += 100; stats.attackSpeed -= 10; } },
  ghost: { name: '幽灵', icon: '👻', detail: '+20% 闪避 · +10% 速度 · -10 生命', weapon: 'knife', apply: (stats, game) => { stats.dodge += 20; stats.speed *= 1.1; stats.maxHp -= 10; game.player.hp = stats.maxHp; } },
  doctor: { name: '医生', icon: '🩺', detail: '+3 再生/秒 · +8% 吸血 · -15% 攻速', weapon: 'pistol', apply: stats => { stats.regeneration += 3; stats.lifesteal += 8; stats.attackSpeed -= 15; } },
  hunter: { name: '猎人', icon: '🎯', detail: '+20% 暴击 · +100 范围 · -8 生命', weapon: 'revolver', apply: (stats, game) => { stats.crit += 20; stats.range += 100; stats.maxHp -= 8; game.player.hp = stats.maxHp; } },
  artificer: { name: '工匠', icon: '🔧', detail: '+8 护甲 · +20% 攻速 · -10% 移速', weapon: 'flamethrower', apply: stats => { stats.armor += 8; stats.attackSpeed += 20; stats.speed *= 0.9; } },
  cyborg: { name: '改造人', icon: '🤖', detail: '+15% 伤害 · +15% 攻速 · -1 再生', weapon: 'smg', apply: stats => { stats.damage += 15; stats.attackSpeed += 15; stats.regeneration -= 1; } },
  glutton: { name: '贪吃鬼', icon: '🍖', detail: '+30 生命 · +5% 吸血 · -12% 移速', weapon: 'axe', apply: (stats, game) => { stats.maxHp += 30; stats.lifesteal += 5; stats.speed *= 0.88; game.player.hp = stats.maxHp; } },
  lich: { name: '巫妖', icon: '💀', detail: '+12% 吸血 · +10% 伤害 · -15 生命', weapon: 'wand', apply: (stats, game) => { stats.lifesteal += 12; stats.damage += 10; stats.maxHp -= 15; game.player.hp = stats.maxHp; } },
  soldier: { name: '士兵', icon: '🪖', detail: '+12 护甲 · +15% 伤害 · -10% 闪避', weapon: 'shotgun', apply: stats => { stats.armor += 12; stats.damage += 15; stats.dodge = Math.max(0, stats.dodge - 10); } },
  knight: { name: '骑士', icon: '🛡️', detail: '+15 护甲 · +20 生命 · -20% 攻速', weapon: 'spear', apply: (stats, game) => { stats.armor += 15; stats.maxHp += 20; stats.attackSpeed -= 20; game.player.hp = stats.maxHp; } },
  demon: { name: '恶魔', icon: '😈', detail: '+40% 伤害 · +8% 吸血 · 最大生命减半', weapon: 'flamethrower', apply: (stats, game) => { stats.damage += 40; stats.lifesteal += 8; stats.maxHp = Math.ceil(stats.maxHp / 2); game.player.hp = stats.maxHp; } },
  king: { name: '土豆国王', icon: '👑', detail: '+25 收获 · +12% 伤害 · +12% 攻速', weapon: 'revolver', apply: stats => { stats.harvesting += 25; stats.damage += 12; stats.attackSpeed += 12; } },
};

export const ITEMS = createExpandedItems();
const ITEM_LIST = Object.values(ITEMS);
const CLASSIC_WEAPON_IDS = ['knife', 'fist', 'axe', 'pistol', 'smg', 'shotgun', 'revolver', 'wand', 'flamethrower'];

const STARTING_ARSENALS = {
  knife: ['knife', 'pistol'], spear: ['spear', 'knife'], axe: ['axe', 'knife', 'pistol'],
  pistol: ['pistol', 'knife'], smg: ['smg', 'pistol', 'knife'], shotgun: ['shotgun', 'pistol'],
  revolver: ['revolver', 'knife'], wand: ['wand', 'knife'], flamethrower: ['flamethrower', 'wand'],
};

export function startingArsenal(characterId = 'balanced') {
  const character = CHARACTERS[characterId] || CHARACTERS.balanced;
  return character.startingWeapons || STARTING_ARSENALS[character.weapon] || [character.weapon, 'knife'];
}
export function gameItems(game) { return game.mode === 'classic' ? CLASSIC_ITEMS : ITEMS; }
export function activeCharacters(game) { return game.mode === 'classic' ? CLASSIC_CHARACTERS : CHARACTERS; }
export const ENEMY_GUIDE = [
  { type: 'chaser', icon: '👾', name: '追猎者', detail: '持续追击，近身造成接触伤害' },
  { type: 'brute', icon: '🦏', name: '蛮力兽', detail: '高生命、高伤害，移动缓慢' },
  { type: 'charger', icon: '🐗', name: '冲锋怪', detail: '短暂蓄力后沿预警路线高速冲锋' },
  { type: 'dashShooter', icon: '💥', name: '弹幕冲锋兽', detail: '蓄力冲锋，途中连续释放三波五向散弹' },
  { type: 'shooter', icon: '👁️', name: '远程眼', detail: '保持距离并发射红色追踪方向弹' },
  { type: 'splitter', icon: '🧬', name: '分裂体', detail: '死亡后分裂成三个高速小型敌人' },
  { type: 'mini', icon: '🐛', name: '幼体', detail: '低生命、高移速的分裂产物' },
  { type: 'elite', icon: '👹', name: '精英怪', detail: '冲锋途中双轮齐射，死亡掉落宝箱与特殊核心' },
  { type: 'boss', icon: '💀', name: '异形首领', detail: '十四向环形弹幕，冲锋途中追加三轮齐射' },
  { type: 'tree', icon: '🌳', name: '果实树', detail: '不移动，击破后掉血包，概率掉宝箱' },
  { type: 'bomber', icon: '💣', name: '自爆兵', detail: '接近后自爆，红圈预警并造成范围伤害' },
  { type: 'healer', icon: '💚', name: '愈合祭司', detail: '周期性治疗周围受伤怪物' },
  { type: 'guardian', icon: '🛡️', name: '护盾卫士', detail: '周期性为附近怪物提供伤害减免护盾' },
  { type: 'teleporter', icon: '🌀', name: '虚空猎手', detail: '周期性传送至玩家侧翼并发射三向弹' },
];
export const CLASSIC_ENEMY_GUIDE = ['chaser', 'brute', 'charger', 'shooter', 'splitter', 'mini', 'elite', 'tree', 'boss'].map(type => ENEMY_GUIDE.find(guide => guide.type === type));

export function weaponSynergies(game) {
  const synergies = [];
  for (const id of Object.keys(WEAPONS)) {
    const count = game.weapons.filter(weapon => weapon.id === id).length;
    const level = count >= 6 ? 6 : count >= 4 ? 4 : count >= 2 ? 2 : 0;
    if (level) synergies.push({ id, name: WEAPONS[id].name, icon: WEAPONS[id].icon, count, level, damage: level === 6 ? 50 : level === 4 ? 25 : 10, speed: level === 6 ? 20 : level === 4 ? 10 : 0 });
  }
  const meleeCount = game.weapons.filter(weapon => WEAPONS[weapon.id].type === 'melee').length;
  const rangedCount = game.weapons.length - meleeCount;
  if (meleeCount >= 3) synergies.push({ id: 'melee', name: '近战大师', icon: '⚔️', count: meleeCount, level: meleeCount >= 6 ? 6 : 3, detail: `近战武器 +${meleeCount >= 6 ? 30 : 15}% 伤害` });
  if (rangedCount >= 3) synergies.push({ id: 'ranged', name: '火力覆盖', icon: '🎯', count: rangedCount, level: rangedCount >= 6 ? 6 : 3, detail: `远程武器 -${rangedCount >= 6 ? 20 : 10}% 冷却` });
  return synergies;
}

export function effectiveWeaponStats(game, weapon) {
  const data = WEAPONS[weapon.id];
  const chunkyDamage = game.chunky ? 1 + Math.floor(game.stats.maxHp / 3) / 100 : 1;
  const classSpeed = game.brawler && data.category === 'unarmed' ? 2 / 3 : game.crazy && weapon.id === 'knife' ? 0.8 : 1;
  if (game.mode === 'classic') return { damageMultiplier: chunkyDamage, cooldownMultiplier: classSpeed };
  const sameCount = game.weapons.filter(candidate => candidate.id === weapon.id).length;
  const sameDamage = sameCount >= 6 ? 1.5 : sameCount >= 4 ? 1.25 : sameCount >= 2 ? 1.1 : 1;
  const sameSpeed = sameCount >= 6 ? 0.8 : sameCount >= 4 ? 0.9 : 1;
  const type = WEAPONS[weapon.id].type;
  const typeCount = game.weapons.filter(candidate => WEAPONS[candidate.id].type === type).length;
  const typeDamage = type === 'melee' && typeCount >= 6 ? 1.3 : type === 'melee' && typeCount >= 3 ? 1.15 : 1;
  const typeSpeed = type === 'ranged' && typeCount >= 6 ? 0.8 : type === 'ranged' && typeCount >= 3 ? 0.9 : 1;
  return { damageMultiplier: sameDamage * typeDamage, cooldownMultiplier: sameSpeed * typeSpeed };
}

export function waveDuration(wave, endless = false) { return wave === 20 && !endless ? 90 : Math.min(60, 15 + wave * 5); }
export function attackInterval(base, attackSpeed) { return base / (1 + Math.max(-90, attackSpeed) / 100); }
export function experienceRequired(level) { return (level + 3) ** 2; }
export function experienceProgress(game) {
  let level = game.level;
  let experience = game.experience;
  let required = experienceRequired(level);
  while (experience >= required) { experience -= required; level++; required = experienceRequired(level); }
  return { level, experience, required };
}

export function createGame(seed = Date.now(), characterId = 'balanced', danger = 0, options = {}) {
  if (typeof options === 'boolean') options = { endless: options, mode: 'sandbox' };
  const mode = options.mode || 'classic';
  const classic = mode === 'classic';
  const roster = classic ? CLASSIC_CHARACTERS : CHARACTERS;
  const character = roster[characterId] || roster.balanced;
  characterId = character.id || Object.keys(roster).find(id => roster[id] === character);
  const difficulty = classic ? Math.max(0, Math.min(5, danger)) : Math.max(1, Math.min(6, danger || 1));
  const endless = classic ? false : Boolean(options.endless);
  const game = {
    mode, characterId, danger: difficulty, endless, difficultyMultiplier: 1 + difficulty * 0.18, spawnInterval: Math.max(0.16, 0.6 - difficulty * 0.055),
    seed, rng: seed >>> 0, width: 1200, height: 700, phase: 'combat', wave: 1,
    waveTime: 0, duration: 20, spawnTime: 0, treeSpawned: false, spawnQueue: [],
    player: { x: 600, y: 350, radius: 18, hp: 60, invulnerable: 0 },
    stats: { maxHp: 60, speed: 315, speedStat: 5, damage: 0, meleeDamage: 0, rangedDamage: 0, elementalDamage: 0, attackSpeed: 0, armor: 0, range: 0, pickupRange: 180, crit: 3, dodge: 0, regeneration: 0.25, lifesteal: 0, harvesting: 0, luck: 0 },
    playerMechanics: { dash: false, lightning: 0, barrier: false }, abilityTimer: 0, dashCooldown: 0,
    weapons: (classic ? character.startingWeapons || [character.weaponChoices[0]] : startingArsenal(characterId)).map(id => ({ id, tier: 1, cooldown: 0.2, angle: 0, flash: 0 })),
    enemies: [], projectiles: [], enemyProjectiles: [], pickups: [], effects: [], hazards: [], shop: [], upgrades: [], inventory: [],
    pendingCrates: 0, crateChoices: [], crateSellPrice: 0,
    materials: 0, experience: 0, specialMaterials: 0, level: 1, pendingUpgrades: 0, kills: 0, nextId: 1, shopLocked: false, shake: 0, alienEyesTimer: 3,
  };
  game.initialWeapons = game.weapons.map(weapon => ({ ...weapon }));
  character.apply(game.stats, game);
  if (classic) { game.stats.maxHp += 20; }
  game.player.hp = game.stats.maxHp;
  if (classic && character.startingItems) game.startingItems = [...character.startingItems];
  if (game.startingItems) for (const id of game.startingItems) if (gameItems(game)[id]) grantItem(game, gameItems(game)[id]);
  game.debugSpawn = type => spawnEnemy(game, type);
  game.debugGrantItem = itemId => grantItem(game, gameItems(game)[itemId]);
  game.debugDash = (x, y) => dashPlayer(game, x, y);
  return game;
}

function random(game) { game.rng = (Math.imul(game.rng, 1664525) + 1013904223) >>> 0; return game.rng / 4294967296; }
function nearest(game, range) {
  let target = null; let best = range * range;
  for (const enemy of game.enemies) { const distance = (enemy.x - game.player.x) ** 2 + (enemy.y - game.player.y) ** 2; if (distance < best) { target = enemy; best = distance; } }
  return target;
}
function spawnEnemy(game, type) {
  const edge = Math.floor(random(game) * 4);
  let x = edge === 0 ? 35 : edge === 1 ? game.width - 35 : 70 + random(game) * 1060;
  let y = edge === 2 ? 35 : edge === 3 ? game.height - 35 : 60 + random(game) * 580;
  if (type !== 'tree' && Math.hypot(x - game.player.x, y - game.player.y) < 300) {
    x = game.player.x < game.width / 2 ? game.width - 35 : 35;
    y = game.player.y < game.height / 2 ? game.height - 35 : 35;
  }
  const base = ENEMIES[type]; const scale = (1 + (game.wave - 1) * 0.2) * game.difficultyMultiplier;
  const earlyRelief = game.mode === 'classic' && game.wave <= 5 ? 0.65 : 1;
  const hp = Math.ceil(base.hp * scale * earlyRelief * (1 + (game.enemyHealthBonus || 0) / 100) * (type === 'boss' && game.wave === 20 ? 1.8 : 1));
  const enemy = { id: game.nextId++, type, x, y, hp, maxHp: hp, speed: base.speed * (1 + game.wave * 0.012), damage: Math.round(base.damage * (1 + game.wave * 0.1) * (1 + (game.danger - 1) * 0.12)), radius: base.radius, dead: false, hit: 0, attackCooldown: 1.2, chargeCooldown: 2.5, chargeTime: 0, chargeShotTimer: 0, chargeShotsLeft: 0, windup: 0, burn: 0, burnTick: 0, shield: type === 'guardian' ? 3 : 0, fuse: -1 };
  game.enemies.push(enemy); return enemy;
}
function drop(game, enemy) {
  const value = enemy.type === 'boss' ? 60 : enemy.type === 'elite' ? 20 : enemy.type === 'brute' ? 3 : 1;
  game.pickups.push({ kind: 'material', x: enemy.x, y: enemy.y, value });
  if (enemy.type === 'tree') {
    game.pickups.push({ kind: 'heal', x: enemy.x - 18, y: enemy.y, value: 12 });
    if (random(game) < 0.55) game.pickups.push({ kind: 'crate', x: enemy.x + 18, y: enemy.y, value: 1 });
  }
  if (enemy.type === 'elite' || enemy.type === 'boss') {
    game.specialMaterials += enemy.type === 'boss' ? 5 : 1;
    game.pickups.push({ kind: 'crate', x: enemy.x + 20, y: enemy.y, value: 1 });
    game.pickups.push({ kind: 'special', x: enemy.x - 20, y: enemy.y, value: enemy.type === 'boss' ? 5 : 1 });
  }
}
function damageEnemy(game, enemy, amount) {
  if (enemy.dead || enemy.type === 'tree' && enemy.hp <= 0) return;
  const critical = random(game) < game.stats.crit / 100;
  const actualAmount = amount * (critical ? 2 : 1) * (enemy.shield > 0 ? 0.4 : 1);
  enemy.hp -= actualAmount; enemy.hit = 0.1;
  game.effects.push({ type: 'text', x: enemy.x, y: enemy.y - 16, text: Math.round(amount * (critical ? 2 : 1)), critical, life: 0.65 });
  if (random(game) < game.stats.lifesteal / 100) game.player.hp = Math.min(game.stats.maxHp, game.player.hp + 1);
  if (enemy.hp <= 0) {
    enemy.dead = true; game.kills++; drop(game, enemy);
    game.effects.push({ type: 'burst', x: enemy.x, y: enemy.y, life: 0.45, color: enemy.type === 'tree' ? '#acd778' : '#f4a07a' });
    if (enemy.type === 'splitter') for (let index = 0; index < 3; index++) { const child = spawnEnemy(game, 'mini'); child.x = enemy.x + index * 16 - 16; child.y = enemy.y + (index % 2) * 18; }
    if (enemy.type === 'boss') game.shake = 1;
  }
}
function hurtPlayer(game, amount, sourceType = 'chaser') {
  if (game.player.invulnerable > 0 || game.phase !== 'combat') return;
  game.lastDamageSource = sourceType;
  if (game.player.shield > 0) { game.player.shield = 0; game.player.invulnerable = 0.6; game.effects.push({ type: 'text', x: game.player.x, y: game.player.y - 25, text: '护盾抵挡', life: 0.8 }); return; }
  if (random(game) < game.stats.dodge / 100) { game.effects.push({ type: 'text', x: game.player.x, y: game.player.y - 25, text: '闪避', life: 0.7 }); if (game.dodgeHeal && random(game) < 0.5) game.player.hp = Math.min(game.stats.maxHp, game.player.hp + game.dodgeHeal); return; }
  const reduction = game.stats.armor >= 0 ? 15 * game.stats.armor / (100 + 15 * game.stats.armor) : -0.6 * game.stats.armor;
  const earlyDamage = game.mode === 'classic' && game.wave <= 5 && sourceType === 'chaser' ? 0.8 : 1;
  game.player.hp -= Math.max(1, Math.round(amount * earlyDamage * (1 - reduction))); game.player.invulnerable = 0.55; game.shake = 0.35;
  game.effects.push({ type: 'hurt', x: game.player.x, y: game.player.y, life: 0.35 });
}
function dashPlayer(game, x, y) {
  if (!game.playerMechanics.dash || game.phase !== 'combat' || game.dashCooldown > 0 || (!x && !y)) return false;
  const length = Math.hypot(x, y);
  game.player.x = Math.max(game.player.radius, Math.min(game.width - game.player.radius, game.player.x + x / length * 180));
  game.player.y = Math.max(game.player.radius, Math.min(game.height - game.player.radius, game.player.y + y / length * 180));
  game.player.invulnerable = 0.45; game.dashCooldown = 3; game.effects.push({ type: 'burst', x: game.player.x, y: game.player.y, life: 0.5, color: '#9edcff' }); return true;
}
function updatePlayerMechanics(game, dt) {
  game.dashCooldown = Math.max(0, game.dashCooldown - dt); game.abilityTimer -= dt;
  if (game.abilityTimer > 0) return;
  game.abilityTimer = 4;
  if (game.playerMechanics.barrier) game.player.shield = 1;
  if (game.playerMechanics.lightning) { for (const enemy of [...game.enemies]) if (!enemy.dead && Math.hypot(enemy.x-game.player.x,enemy.y-game.player.y)<400) { damageEnemy(game, enemy, 28 * game.playerMechanics.lightning * (1+game.stats.damage/100)); game.effects.push({ type:'burst', x:enemy.x, y:enemy.y, life:0.5, color:'#b6c7ff' }); } }
}
function fireWeapons(game, dt) {
  for (const weapon of game.weapons) {
    const data = WEAPONS[weapon.id]; weapon.cooldown -= dt; weapon.flash = Math.max(0, weapon.flash - dt);
    const earlyRange = game.mode === 'classic' && game.wave <= 5 && data.type === 'melee' ? 45 : 0;
    const target = nearest(game, data.range + earlyRange + game.stats.range + (data.type === 'melee' ? 0 : 80));
    if (target) weapon.angle = Math.atan2(target.y - game.player.y, target.x - game.player.x);
    if (weapon.cooldown > 0 || !target) continue;
    const synergy = effectiveWeaponStats(game, weapon);
    const scaling = weapon.id === 'wand' ? game.stats.elementalDamage : data.type === 'melee' ? game.stats.meleeDamage : game.stats.rangedDamage;
    const damage = (data.damage + scaling) * (1 + (weapon.tier - 1) * 0.85) * (1 + game.stats.damage / 100) * synergy.damageMultiplier;
    weapon.cooldown = attackInterval(data.cooldown, game.stats.attackSpeed) * synergy.cooldownMultiplier; weapon.flash = 0.14;
    if (data.type === 'ranged') {
      const pellets = data.pellets || 1;
      for (let index = 0; index < pellets; index++) { const angle = weapon.angle + (index - (pellets - 1) / 2) * 0.14; game.projectiles.push({ x: game.player.x, y: game.player.y, vx: Math.cos(angle) * 760, vy: Math.sin(angle) * 760, damage, life: 0.8, hit: new Set(), remaining: data.pierce || 0, color: data.color, burn: data.burn, chain: data.chain }); }
    } else {
      for (const enemy of game.enemies) { const dx = enemy.x - game.player.x; const dy = enemy.y - game.player.y; const angle = Math.atan2(dy, dx); const delta = Math.atan2(Math.sin(angle - weapon.angle), Math.cos(angle - weapon.angle)); if (Math.hypot(dx, dy) < data.range + earlyRange + game.stats.range / 2 && Math.abs(delta) < (data.arc || 1.1)) { damageEnemy(game, enemy, damage); if (game.itemBurn) igniteEnemy(game, enemy); } }
    }
  }
}
function grantItem(game, item) {
  if (!item) return false;
  item.apply(game.stats, game);
  const owned = game.inventory.find(ownedItem => ownedItem.id === item.id);
  if (owned) owned.count++; else game.inventory.push({ id: item.id, count: 1 });
  game.effects.push({ type: 'text', x: game.player.x, y: game.player.y - 35, text: `获得：${item.name}`, life: 2 });
  return true;
}
function availableClassicItems(game) {
  return Object.values(CLASSIC_ITEMS).filter(item => !item.limit || (game.inventory.find(owned => owned.id === item.id)?.count || 0) < item.limit);
}
function igniteEnemy(game, enemy, spread = true) {
  if (!enemy || enemy.dead) return;
  enemy.burn = 2; enemy.burnTick = 0.5; enemy.burnDamage = 4 + game.stats.elementalDamage;
  if (!spread || !game.burnSpread) return;
  const targets = game.enemies.filter(other => !other.dead && other.id !== enemy.id && !other.burnSpread && Math.hypot(other.x - enemy.x, other.y - enemy.y) < 180).slice(0, game.burnSpread);
  for (const other of targets) { other.burnSpread = true; igniteEnemy(game, other, false); }
}
function rollUpgrades(game) {
  const pool = game.mode === 'classic' ? UPGRADES.filter(upgrade => !['lightning', 'barrier', 'dash'].includes(upgrade.id)).map(upgrade => ({
    ...upgrade,
    apply: upgrade.id === 'hp' ? (stats, target) => applyStats(target, { maxHp: 8 })
      : upgrade.id === 'speed' ? (stats, target) => applyStats(target, { speed: 8 })
      : upgrade.id === 'lifesteal' ? (stats, target) => applyStats(target, { lifesteal: 4 })
      : upgrade.id === 'dodge' ? (stats, target) => applyStats(target, { dodge: 8 })
      : upgrade.apply,
  })) : [...UPGRADES];
  game.upgrades = [];
  const count = game.mode === 'classic' ? 4 : 3;
  while (game.upgrades.length < count) game.upgrades.push(pool.splice(Math.floor(random(game) * pool.length), 1)[0]);
}
function openCrate(game) {
  game.materials += game.crateMaterials || 0;
  if (game.mode === 'classic') {
    const pool = availableClassicItems(game);
    if (pool.length) grantItem(game, pool[Math.floor(random(game) * pool.length)]);
    return;
  }
  game.pendingCrates++;
  game.effects.push({ type: 'text', x: game.player.x, y: game.player.y - 35, text: `宝箱待开启 ×${game.pendingCrates}`, life: 2 });
}
function endWave(game) {
  for (const pickup of game.pickups) if (pickup.kind === 'material') { game.materials += pickup.value; game.experience += pickup.value; }
  if (game.mode === 'classic') {
    game.materials += game.stats.harvesting; game.experience += game.stats.harvesting;
    game.stats.harvesting = Math.floor(game.stats.harvesting * 0.8);
    while (game.experience >= experienceRequired(game.level)) {
      game.experience -= experienceRequired(game.level);
      game.level++;
      game.pendingUpgrades++;
      game.stats.maxHp++;
      game.player.hp++;
    }
  } else game.level++;
  game.pickups = []; game.enemies = []; game.projectiles = []; game.enemyProjectiles = []; game.hazards = [];
  if (!game.upgrades.length && (game.mode !== 'classic' || game.pendingUpgrades > 0)) rollUpgrades(game);
  game.phase = game.upgrades.length ? 'upgrade' : game.pendingCrates > 0 && game.mode !== 'classic' ? 'crate' : 'shop';
  if (game.phase === 'crate') prepareCrateChoices(game);
  else if (game.phase === 'shop') rollShop(game);
}
function moveEnemy(game, enemy, dt) {
  const dx = game.player.x - enemy.x; const dy = game.player.y - enemy.y; const distance = Math.hypot(dx, dy) || 1;
  enemy.attackCooldown -= dt; enemy.chargeCooldown -= dt; enemy.hit = Math.max(0, enemy.hit - dt);
  if (enemy.type === 'tree') return;
  if (enemy.type === 'shooter') {
    const direction = distance < 220 ? -1 : distance > 350 ? 1 : 0;
    enemy.x += dx / distance * enemy.speed * direction * dt; enemy.y += dy / distance * enemy.speed * direction * dt;
    if (enemy.attackCooldown <= 0) { const speed = 280; game.enemyProjectiles.push({ x: enemy.x, y: enemy.y, vx: dx / distance * speed, vy: dy / distance * speed, damage: enemy.damage, life: 3, sourceType: enemy.type }); enemy.attackCooldown = 1.6; }
  } else if (enemy.type === 'charger' || enemy.type === 'dashShooter' || enemy.type === 'elite' || enemy.type === 'boss') {
    if (enemy.chargeTime > 0) {
      enemy.x += enemy.chargeX * enemy.speed * 5 * dt; enemy.y += enemy.chargeY * enemy.speed * 5 * dt; enemy.chargeTime -= dt; enemy.chargeShotTimer -= dt;
      if (enemy.chargeShotsLeft > 0 && enemy.chargeShotTimer <= 0) {
        const count = enemy.type === 'dashShooter' ? 5 : enemy.type === 'elite' ? 8 : 12;
        const baseAngle = Math.atan2(enemy.chargeY, enemy.chargeX);
        for (let index = 0; index < count; index++) { const angle = enemy.type === 'dashShooter' ? baseAngle + (index - 2) * 0.28 : index / count * Math.PI * 2; game.enemyProjectiles.push({ x: enemy.x, y: enemy.y, vx: Math.cos(angle) * 260, vy: Math.sin(angle) * 260, damage: enemy.damage, life: 3, sourceType: enemy.type }); }
        enemy.chargeShotsLeft--; enemy.chargeShotTimer = 0.13;
      }
    }
    else if (enemy.windup > 0) { enemy.windup -= dt; if (enemy.windup <= 0) { enemy.chargeTime = 0.5; enemy.chargeShotsLeft = enemy.type === 'dashShooter' ? 3 : enemy.type === 'elite' ? 2 : enemy.type === 'boss' ? 3 : 0; enemy.chargeShotTimer = 0; } }
    else { enemy.x += dx / distance * enemy.speed * dt; enemy.y += dy / distance * enemy.speed * dt; if (enemy.chargeCooldown <= 0) { enemy.windup = 0.6; enemy.chargeX = dx / distance; enemy.chargeY = dy / distance; enemy.chargeCooldown = enemy.type === 'boss' ? 2.3 : 3.5; game.hazards.push({ type: 'line', x: enemy.x, y: enemy.y, dx: enemy.chargeX, dy: enemy.chargeY, life: 0.6 }); } }
    if (enemy.type === 'boss' && enemy.attackCooldown <= 0) { for (let index = 0; index < 14; index++) { const angle = index / 14 * Math.PI * 2 + game.waveTime; game.enemyProjectiles.push({ x: enemy.x, y: enemy.y, vx: Math.cos(angle) * 230, vy: Math.sin(angle) * 230, damage: 10 + game.wave, life: 4, sourceType: enemy.type }); } enemy.attackCooldown = 2.1; game.shake = 0.25; }
  } else { enemy.x += dx / distance * enemy.speed * dt; enemy.y += dy / distance * enemy.speed * dt; }
  enemy.x = Math.max(enemy.radius, Math.min(game.width - enemy.radius, enemy.x)); enemy.y = Math.max(enemy.radius, Math.min(game.height - enemy.radius, enemy.y));
  if (Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y) < enemy.radius + game.player.radius) hurtPlayer(game, enemy.damage, enemy.type);
}

export function stepGame(game, dt, input = { x: 0, y: 0 }) {
  if (game.phase !== 'combat') return;
  game.waveTime += dt; game.spawnTime -= dt; game.player.invulnerable = Math.max(0, game.player.invulnerable - dt); game.shake = Math.max(0, game.shake - dt);
  const length = Math.hypot(input.x, input.y) || 1;
  game.player.x = Math.max(game.player.radius, Math.min(game.width - game.player.radius, game.player.x + input.x / length * game.stats.speed * dt));
  game.player.y = Math.max(game.player.radius, Math.min(game.height - game.player.radius, game.player.y + input.y / length * game.stats.speed * dt));
  game.player.hp = Math.min(game.stats.maxHp, game.player.hp + game.stats.regeneration * dt);
  if (game.waveTime >= game.duration) {
    if (game.wave === 20 && !game.endless && game.enemies.some(enemy => enemy.type === 'boss' && !enemy.dead)) return;
    if (game.wave === 20 && !game.endless) game.phase = 'victory'; else endWave(game); return;
  }
  const bossWave = game.wave % 10 === 0;
  if (bossWave && !game.bossSpawned) { spawnEnemy(game, 'boss'); game.bossSpawned = true; }
  if (!game.treeSpawned && game.waveTime > 3) { const tree = spawnEnemy(game, 'tree'); tree.x = 160 + random(game) * 880; tree.y = 100 + random(game) * 500; game.treeSpawned = true; }
  const earlyCapacity = game.mode === 'classic' && game.wave <= 5 ? 4 + game.wave : Infinity;
  if (!bossWave && game.spawnTime <= 0 && game.enemies.filter(enemy => enemy.type !== 'tree').length < earlyCapacity) {
    const roll = random(game); let type = 'chaser';
    if (game.wave >= 3 && roll < 0.16) type = 'charger';
    else if (game.wave >= 4 && roll < 0.25) type = 'shooter';
    else if (game.mode !== 'classic' && game.wave >= 4 && roll < 0.34) type = 'dashShooter';
    else if (game.wave >= 5 && roll < 0.40) type = 'splitter';
    else if (game.wave >= 4 && roll < 0.56) type = 'brute';
    else if (game.wave >= 6 && roll > 0.97) type = 'elite';
    spawnEnemy(game, type); game.spawnTime = Math.max(0.08, game.spawnInterval * (game.mode === 'classic' && game.wave <= 5 ? 1.5 : 1) - game.wave * 0.018);
    if (game.wave >= 8 && random(game) < 0.2) spawnEnemy(game, 'chaser');
  }
  fireWeapons(game, dt);
  for (const projectile of game.projectiles) {
    projectile.x += projectile.vx * dt; projectile.y += projectile.vy * dt; projectile.life -= dt;
    for (const enemy of game.enemies) if (!enemy.dead && !projectile.hit.has(enemy.id) && Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y) < enemy.radius + 4) {
      projectile.hit.add(enemy.id); damageEnemy(game, enemy, projectile.damage); if (projectile.burn || game.itemBurn) igniteEnemy(game, enemy);
      if (projectile.chain) { const chained = game.enemies.find(other => !other.dead && other.id !== enemy.id && Math.hypot(other.x - enemy.x, other.y - enemy.y) < 150); if (chained) damageEnemy(game, chained, projectile.damage * 0.65); }
      if (projectile.remaining-- <= 0) projectile.life = 0; break;
    }
  }
  game.projectiles = game.projectiles.filter(projectile => projectile.life > 0);
  if (game.alienEyes) {
    game.alienEyesTimer -= dt;
    if (game.alienEyesTimer <= 0) { for (let index = 0; index < 6; index++) { const angle = index / 6 * Math.PI * 2; game.projectiles.push({ x: game.player.x, y: game.player.y, vx: Math.cos(angle) * 450, vy: Math.sin(angle) * 450, damage: 6 + game.stats.elementalDamage, life: 1.3, hit: new Set(), remaining: 0, color: '#d2a8ff' }); } game.alienEyesTimer = 3; }
  }
  for (const enemy of game.enemies) { moveEnemy(game, enemy, dt); if (enemy.burn > 0) { enemy.burn -= dt; enemy.burnTick -= dt; if (enemy.burnTick <= 0) { damageEnemy(game, enemy, enemy.burnDamage || 4); enemy.burnTick = 0.5; } } }
  for (const projectile of game.enemyProjectiles) { projectile.x += projectile.vx * dt; projectile.y += projectile.vy * dt; projectile.life -= dt; if (Math.hypot(projectile.x - game.player.x, projectile.y - game.player.y) < game.player.radius + 5) { hurtPlayer(game, projectile.damage, projectile.sourceType || 'shooter'); projectile.life = 0; } }
  game.enemyProjectiles = game.enemyProjectiles.filter(projectile => projectile.life > 0);
  game.enemies = game.enemies.filter(enemy => !enemy.dead);
  for (let index = game.pickups.length - 1; index >= 0; index--) {
    const pickup = game.pickups[index]; const dx = game.player.x - pickup.x; const dy = game.player.y - pickup.y; const distance = Math.hypot(dx, dy);
    const range = pickup.kind === 'material' ? game.stats.pickupRange : 42;
    if (distance < range && distance > 1) { const movement = Math.min(distance, 560 * dt); pickup.x += dx / distance * movement; pickup.y += dy / distance * movement; }
    if (distance < 28) {
      if (pickup.kind === 'material') { const value = game.mode === 'classic' ? pickup.value : Math.max(1, Math.round(pickup.value * (1 + game.stats.harvesting / 200))); game.materials += value; game.experience += value; }
      else if (pickup.kind === 'heal') { const value = pickup.value + (game.consumableBonus || 0) + (game.chunky ? 3 : 0); game.player.hp = Math.min(game.stats.maxHp, game.player.hp + value); game.effects.push({ type: 'text', x: game.player.x, y: game.player.y - 25, text: `+${value} HP`, heal: true, life: 1 }); }
      else if (pickup.kind === 'crate') openCrate(game);
      game.pickups.splice(index, 1);
    }
  }
  for (const effect of game.effects) { effect.life -= dt; if (effect.type === 'text') effect.y -= 35 * dt; }
  game.effects = game.effects.filter(effect => effect.life > 0); game.hazards = game.hazards.filter(hazard => (hazard.life -= dt) > 0);
  if (game.player.hp <= 0) { game.player.hp = 0; game.phase = 'defeat'; }
}

function enterShop(game) { game.phase = 'shop'; rollShop(game); }
function prepareCrateChoices(game) {
  const pool = Object.values(ITEMS);
  game.crateChoices = [pool.splice(Math.floor(random(game) * pool.length), 1)[0], pool[Math.floor(random(game) * pool.length)]];
  game.crateSellPrice = 10 + Math.floor(random(game) * 41);
}
export function chooseUpgrade(game, index) {
  if (game.phase !== 'upgrade' || !game.upgrades[index]) return false;
  game.upgrades[index].apply(game.stats, game); game.upgrades = [];
  if (game.mode === 'classic') game.pendingUpgrades = Math.max(0, game.pendingUpgrades - 1);
  if (game.pendingUpgrades > 0) rollUpgrades(game);
  else if (game.pendingCrates > 0) { game.phase = 'crate'; prepareCrateChoices(game); }
  else enterShop(game);
  return true;
}
export function rerollUpgrades(game) {
  const price = Math.max(1, game.wave);
  if (game.phase !== 'upgrade' || game.materials < price) return false;
  game.materials -= price; rollUpgrades(game); return true;
}
export function chooseCrateReward(game, index) {
  if (game.phase !== 'crate' || !game.crateChoices[index]) return false;
  grantItem(game, game.crateChoices[index]); game.crateChoices = []; game.pendingCrates--;
  if (game.pendingCrates > 0) prepareCrateChoices(game);
  else enterShop(game);
  return true;
}
export function sellCrateReward(game) {
  if (game.phase !== 'crate' || game.pendingCrates <= 0) return false;
  game.materials += game.crateSellPrice; game.crateChoices = []; game.pendingCrates--;
  if (game.pendingCrates > 0) prepareCrateChoices(game);
  else enterShop(game);
  return true;
}
export function weightedWeaponIds(game) {
  const ids = game.mode === 'classic' ? CLASSIC_WEAPON_IDS.filter(id => !(game.characterId === 'ranger' && WEAPONS[id].type === 'melee')) : Object.keys(WEAPONS);
  return Object.fromEntries(ids.map(id => [id, 1 + game.weapons.filter(weapon => weapon.id === id && weapon.tier < 4).length * 3]));
}
function chooseWeaponId(game) {
  const weights = weightedWeaponIds(game);
  const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
  let roll = random(game) * total;
  for (const [id, weight] of Object.entries(weights)) { roll -= weight; if (roll <= 0) return id; }
  return 'knife';
}
export function shopWeaponPrice(game, id, tier = 1) {
  return Math.round((WEAPONS[id].price + game.wave * 2) * (tier === 3 ? 4 : tier === 2 ? 2.2 : 1));
}
function rollWeaponTier(game) {
  if (game.mode === 'classic') return 1;
  const tierThreeChance = game.wave >= 8 ? Math.min(0.16, 0.03 + (game.wave - 8) * 0.01) : 0;
  const tierTwoChance = Math.min(0.38, 0.08 + (game.wave - 1) * 0.025);
  const roll = random(game);
  return roll < tierThreeChance ? 3 : roll < tierThreeChance + tierTwoChance ? 2 : 1;
}
export function rollShop(game) {
  const locked = (game.shop || []).filter(item => item.locked && !item.sold);
  if (game.lockedShop?.length) locked.push(...game.lockedShop.map(item => ({ ...item })));
  game.lockedShop = [];
  game.shop = Array.from({ length: 4 }, (_, index) => {
    if (locked[index]) return locked[index];
    if (index === 0 || random(game) < 0.5) { const id = chooseWeaponId(game); const tier = rollWeaponTier(game); return { kind: 'weapon', id, tier, price: shopWeaponPrice(game, id, tier), sold: false, locked: false }; }
    const items = game.mode === 'classic' ? availableClassicItems(game) : Object.values(ITEMS); const item = items[Math.floor(random(game) * items.length)]; return { kind: 'item', id: item.id, name: item.name, detail: item.detail, price: game.mode === 'classic' ? item.price : item.custom ? item.price : 14 + game.wave * 2, sold: false, locked: false };
  });
  if (game.mode === 'classic' && game.wave === 1 && game.weapons.length && !game.shop[0].locked) {
    const id = game.weapons[0].id;
    if (!(game.characterId === 'ranger' && WEAPONS[id].type === 'melee')) game.shop[0] = { kind: 'weapon', id, tier: 1, price: shopWeaponPrice(game, id, 1), sold: false, locked: false };
  }
}
export function buyShopItem(game, index) {
  const item = game.shop[index]; if (game.phase !== 'shop' || !item || item.sold || game.materials < item.price || item.kind === 'weapon' && game.weapons.length >= 6 || game.characterId === 'ranger' && item.kind === 'weapon' && WEAPONS[item.id].type === 'melee') return false;
  if (game.mode === 'classic' && item.kind === 'item' && !availableClassicItems(game).some(candidate => candidate.id === item.id)) return false;
  game.materials -= item.price; item.sold = true;
  if (item.kind === 'weapon') game.weapons.push({ id: item.id, tier: item.tier || 1, cooldown: 0.2, angle: 0, flash: 0 });
  else { const itemData = gameItems(game)[item.id] || UPGRADES.find(upgrade => upgrade.id === item.id); grantItem(game, itemData); }
  return true;
}
export function combineWeapons(game, index) { if (game.phase !== 'shop') return false; const weapon = game.weapons[index]; if (!weapon || weapon.tier >= 4) return false; const match = game.weapons.findIndex((candidate, i) => i !== index && candidate.id === weapon.id && candidate.tier === weapon.tier); if (match < 0) return false; game.weapons.splice(match, 1); game.weapons[match < index ? index - 1 : index].tier++; return true; }
export function recycleWeapon(game, index) { const weapon = game.weapons[index]; if (game.phase !== 'shop' || !weapon || game.weapons.length <= 1) return false; game.materials += Math.floor(WEAPONS[weapon.id].price * 0.4 * weapon.tier); game.weapons.splice(index, 1); return true; }
export function restartRun(game) { return createGame(game.seed, game.characterId, game.danger, { mode: game.mode, endless: game.endless }); }
export function nextWave(game) { if (game.phase !== 'shop') return; game.lockedShop = game.shop.filter(item => item.locked && !item.sold); game.wave++; game.waveTime = 0; game.duration = waveDuration(game.wave, game.endless); game.spawnTime = 0; game.bossSpawned = false; game.treeSpawned = false; game.spawnQueue = []; game.player.hp = Math.min(game.stats.maxHp, game.player.hp + 3); game.phase = 'combat'; }
