const statLabels = { maxHp: '生命', meleeDamage: '近战伤害', rangedDamage: '远程伤害', elementalDamage: '元素伤害', damage: '%伤害', attackSpeed: '%攻速', crit: '%暴击', range: '范围', armor: '护甲', dodge: '%闪避', speed: '%速度', luck: '幸运', harvesting: '收获', regeneration: '再生', lifesteal: '%吸血', pickupRange: '拾取' };
const definitions = [
  ['coffee', '咖啡', '☕', 1, 20, { attackSpeed: 10, damage: -2 }],
  ['fertilizer', '肥料', '🌱', 1, 15, { harvesting: 8, meleeDamage: -1 }],
  ['glasses', '眼镜', '👓', 2, 35, { range: 25, crit: 5, damage: -3 }],
  ['medal', '勋章', '🎖️', 2, 45, { damage: 8, speed: -3 }],
  ['alloy', '合金', '🛡️', 3, 65, { armor: 3, maxHp: 5, speed: -5 }],
  ['tooth', '尖牙', '🩸', 1, 25, { lifesteal: 2, maxHp: -2 }],
  ['boots', '火箭靴', '🥾', 2, 40, { speed: 8, range: -15 }],
  ['bag', '背包', '🎒', 1, 15, { speed: -1 }, { crateMaterials: 15, limit: 3, detail: '拾取宝箱+15材料 · -1%速度' }],
  ['alienBaby', '外星宝宝', '👶', 3, 80, { maxHp: 15 }, { enemyHealth: 10, detail: '+15生命 · +10%敌人生命' }],
  ['acid', '酸液', '🧪', 2, 65, { maxHp: 8, dodge: -2 }],
  ['adrenaline', '肾上腺素', '💉', 3, 60, { dodge: 5 }, { dodgeHeal: 5, limit: 1, detail: '+5%闪避 · 闪避50%回复5生命' }],
  ['alienEyes', '外星眼', '👁️', 2, 50, {}, { alienEyes: true, detail: '每3秒发射6颗元素眼球' }],
  ['anvil', '铁砧', '🔨', 4, 90, { armor: 3 }, { detail: '+3护甲（简化版不再升级武器）' }],
  ['potato', '土豆', '🥔', 2, 40, { maxHp: 3, regeneration: 1, harvesting: 3 }],
  ['battery', '电池', '🔋', 1, 25, { elementalDamage: 3, maxHp: -2 }],
  ['powerFist', '强力拳套', '🥊', 3, 70, { meleeDamage: 8, attackSpeed: 8, maxHp: -3 }],
  ['belt', '腰带', '🥋', 3, 70, { meleeDamage: 6, crit: 5, speed: -4 }],
  ['book', '书本', '📖', 1, 20, { elementalDamage: 4, rangedDamage: -2 }],
  ['nightGoggles', '夜视仪', '🥽', 2, 45, { crit: 8, range: 20, dodge: -2 }],
  ['thickSkin', '厚皮', '🦏', 3, 60, { armor: 3, maxHp: 5, speed: -3 }],
  ['clover', '四叶草', '🍀', 1, 25, { luck: 15, harvesting: -3 }],
  ['cuteMonkey', '可爱猴子', '🐒', 2, 45, { harvesting: -5 }, { healBonus: 2, detail: '消耗品额外回复2 · -5收获' }],
  ['cyclops', '独眼', '👁️', 3, 65, { damage: 12, range: -25 }],
  ['dynamite', '炸药', '🧨', 2, 45, { damage: 10, maxHp: -3 }],
  ['thunderSword', '雷霆之力', '⚡', 3, 65, { elementalDamage: 5, attackSpeed: 8, maxHp: -2 }],
  ['focus', '专注', '🎯', 3, 70, { damage: 20, attackSpeed: -10 }],
  ['gamblingToken', '赌博代币', '🎰', 2, 40, { luck: 20, damage: -5 }],
  ['huntingTrophy', '狩猎战利品', '🏹', 3, 70, { crit: 10, range: -15 }],
  ['scaredSausage', '害怕的香肠', '🌭', 2, 40, { elementalDamage: 3 }, { burn: true, detail: '攻击附带燃烧 · +3元素伤害' }],
  ['snake', '蛇', '🐍', 2, 35, { maxHp: -1 }, { burnSpread: 1, detail: '燃烧传播额外1个敌人 · -1生命' }],
];

export const CLASSIC_ITEMS = Object.fromEntries(definitions.map(([id, name, icon, rarity, price, stats, extra = {}]) => [id, {
  id, name, icon, rarity, price, stats, ...extra,
  detail: extra.detail || Object.entries(stats).map(([key, value]) => `${value > 0 ? '+' : ''}${value}${statLabels[key]}`).join(' · '),
  apply(target, game) {
    applyStats(game, stats);
    if (extra.crateMaterials) game.crateMaterials = (game.crateMaterials || 0) + extra.crateMaterials;
    if (extra.healBonus) game.consumableBonus = (game.consumableBonus || 0) + extra.healBonus;
    if (extra.dodgeHeal) game.dodgeHeal = extra.dodgeHeal;
    if (extra.enemyHealth) game.enemyHealthBonus = (game.enemyHealthBonus || 0) + extra.enemyHealth;
    if (extra.alienEyes) game.alienEyes = true;
    if (extra.burn) game.itemBurn = true;
    if (extra.burnSpread) game.burnSpread = (game.burnSpread || 0) + extra.burnSpread;
  },
}]));

export const CLASSIC_CHARACTERS = {
  balanced: { name: '全能者', icon: '🥔', detail: '+5生命 · +5%速度 · +8收获', weaponChoices: ['knife', 'pistol', 'smg'], recommended: '任意武器与属性', unlock: 'potato', apply(stats, game) { applyStats(game, { maxHp: 5, speed: 5, harvesting: 8 }); } },
  brawler: { name: '斗士', icon: '👊', detail: '双拳 · 拳套+50%攻速 · +15%闪避 · -50范围/远程', weaponChoices: ['fist'], startingWeapons: ['fist', 'fist'], recommended: '拳头、近战、闪避', unlock: 'powerFist', apply(stats, game) { applyStats(game, { dodge: 15, range: -50, rangedDamage: -50 }); game.brawler = true; } },
  crazy: { name: '狂人', icon: '🤪', detail: '小刀 · +100范围 · 精准+25%攻速 · -30%闪避', weaponChoices: ['knife'], recommended: '小刀、近战、暴击', unlock: 'huntingTrophy', apply(stats, game) { applyStats(game, { range: 100, dodge: -30 }); game.crazy = true; } },
  ranger: { name: '游侠', icon: '🏹', detail: '手枪 · +50范围 · 远程修正×1.5 · 禁近战', weaponChoices: ['pistol'], recommended: '枪械、远程、范围', unlock: 'nightGoggles', rangedOnly: true, apply(stats, game) { applyStats(game, { range: 50 }); game.rangedDamageModifier = 1.5; game.maxHpModifier = 0.75; } },
  mage: { name: '法师', icon: '🔮', detail: '法杖 · 香肠与蛇 · 元素修正×1.25 · 工程-50%', weaponChoices: ['wand'], recommended: '法杖、元素、燃烧', unlock: 'thunderSword', apply(stats, game) { game.elementalModifier = 1.25; game.startingItems = ['scaredSausage', 'snake']; } },
  chunky: { name: '壮汉', icon: '🍔', detail: '生命×1.25 · 每3生命+1%伤害 · 禁吸血/速度变化', weaponChoices: ['axe'], recommended: '战斧、生命、护甲', unlock: 'thickSkin', chunky: true, apply(stats, game) { game.maxHpModifier = 1.25; game.chunky = true; } },
};

export function applyStats(game, changes) {
  for (const [key, rawValue] of Object.entries(changes)) {
    let value = rawValue;
    if (key === 'maxHp') value *= game.maxHpModifier || 1;
    if (key === 'rangedDamage') value *= game.rangedDamageModifier || 1;
    if (key === 'elementalDamage') value *= game.elementalModifier || 1;
    if (key === 'speed' && game.chunky) continue;
    if (key === 'dodge' && game.chunky) value *= 0.5;
    if (key === 'lifesteal' && game.chunky) continue;
    if (key === 'speed') game.stats.speed *= 1 + value / 100;
    else game.stats[key] = (game.stats[key] || 0) + value;
  }
  if (changes.maxHp) game.player.hp = Math.min(game.stats.maxHp, game.player.hp + changes.maxHp * (game.maxHpModifier || 1));
}
