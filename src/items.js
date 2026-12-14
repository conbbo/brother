export const BASE_ITEMS = {
  coffee: { id: 'coffee', name: '咖啡', icon: '☕', detail: '+15% 攻击速度', apply: stats => { stats.attackSpeed += 15; } },
  alloy: { id: 'alloy', name: '合金板', icon: '🛡️', detail: '+4 护甲 · -3% 速度', apply: stats => { stats.armor += 4; stats.speed *= 0.97; } },
  fertilizer: { id: 'fertilizer', name: '肥料', icon: '🌱', detail: '+1.5 生命再生/秒', apply: stats => { stats.regeneration += 1.5; } },
  glasses: { id: 'glasses', name: '瞄准镜', icon: '🎯', detail: '+12% 暴击率 · +20 范围', apply: stats => { stats.crit += 12; stats.range += 20; } },
  medal: { id: 'medal', name: '战斗勋章', icon: '🎖️', detail: '+18% 伤害 · -2 护甲', apply: stats => { stats.damage += 18; stats.armor -= 2; } },
  bag: { id: 'bag', name: '材料背包', icon: '🎒', detail: '+20 收获 · +60 拾取范围', apply: stats => { stats.harvesting += 20; stats.pickupRange += 60; } },
  tooth: { id: 'tooth', name: '尖牙', icon: '🩸', detail: '+6% 生命窃取 · +5 生命', apply: (stats, game) => { stats.lifesteal += 6; stats.maxHp += 5; game.player.hp += 5; } },
  boots: { id: 'boots', name: '火箭靴', icon: '🥾', detail: '+12% 速度 · +5% 闪避', apply: stats => { stats.speed *= 1.12; stats.dodge += 5; } },
};

const itemNames = [
  '苹果派', '外星心脏', ' baby土豆', '机械眼球', '力量腰带', '尖刺外壳', '玻璃大炮', '血液电池', '磁性核心', '幸运骰子',
  '战术手套', '弹簧鞋', '巨人之戒', '植物种子', '吸血披风', '精准芯片', '冷却液', '黄金土豆', '矿工头盔', '防爆背心',
  '毒素腺体', '火焰核心', '寒冰护符', '雷霆线圈', '猎手护符', '石头皮肤', '野性图腾', '破旧披风', '骑士纹章', '佣兵合同',
  '突变血清', '炼金烧瓶', '吸血鬼指环', '医疗注射器', '纳米修复器', '外星骨髓', '战地口粮', '肾上腺素', '心脏起搏器', '再生凝胶',
  '子弹带', '扩容弹匣', '高压枪管', '重型枪托', '近战磨刀石', '伸缩长矛', '锋锐斧刃', '双手握把', '爆裂弹头', '穿透弹芯',
  '连击计数器', '怒气药水', '战斗狂热', '危险警报', '镜面护盾', '荆棘甲片', '柔软内衬', '钛合金骨架', '硬化皮肤', '巨人肩甲',
  '轻盈羽毛', '疾风之靴', '残影发生器', '相位披风', '闪避护符', '小型推进器', '滚轮鞋底', '宇航服', '反重力腰带', '弹簧关节',
  '丰收镰刀', '种植手册', '肥沃土壤', '金色麦穗', '商业头脑', '旧收银机', '储蓄罐', '复利契约', '走私者背包', '材料磁铁',
  '宝石探测器', '怪物图鉴', '考古工具', '赏金徽章', '精英猎手印记', '首领王冠', '宝箱钥匙', '补给空投', '外星地图', '神秘罗盘',
  '暗影之牙', '血色晶体', '混沌魔方', '虚空碎片', '恶魔契约', '天使羽毛', '圣光护符', '古代遗物', '土豆圣杯', '时光沙漏',
];

const statConfigs = [
  { stat: 'maxHp', label: '最大生命', icon: '❤️', step: 3 },
  { stat: 'damage', label: '% 伤害', icon: '💥', step: 3 },
  { stat: 'attackSpeed', label: '% 攻击速度', icon: '⚡', step: 3 },
  { stat: 'armor', label: '护甲', icon: '🛡️', step: 1 },
  { stat: 'dodge', label: '% 闪避', icon: '🌀', step: 2 },
  { stat: 'regeneration', label: ' 生命再生/秒', icon: '🌱', step: 0.4 },
  { stat: 'lifesteal', label: '% 生命窃取', icon: '🩸', step: 1 },
  { stat: 'crit', label: '% 暴击率', icon: '🎯', step: 3 },
  { stat: 'range', label: '范围', icon: '👁️', step: 12 },
  { stat: 'harvesting', label: '收获', icon: '🌾', step: 5 },
  { stat: 'pickupRange', label: '拾取范围', icon: '🧲', step: 25 },
  { stat: 'speed', label: '% 移动速度', icon: '👟', step: 2 },
];

export function createExpandedItems() {
  const items = { ...BASE_ITEMS };
  itemNames.forEach((name, index) => {
    const primary = statConfigs[index % statConfigs.length];
    const secondary = statConfigs[(index * 5 + 3) % statConfigs.length];
    const primaryValue = Math.round(primary.step * (1 + Math.floor(index / statConfigs.length) * 0.25) * 10) / 10;
    const secondaryValue = Math.round(secondary.step * (1 + (index % 4) * 0.25) * 10) / 10;
    const drawback = statConfigs[(index * 7 + 4) % statConfigs.length];
    const drawbackValue = -Math.max(1, Math.round(drawback.step * 0.5 * 10) / 10);
    const signed = value => `${value > 0 ? '+' : ''}${value}`;
    const id = `relic_${String(index + 1).padStart(3, '0')}`;
    items[id] = {
      id, name, icon: primary.icon,
      detail: `${signed(primaryValue)} ${primary.label} · ${signed(secondaryValue)} ${secondary.label} · ${signed(drawbackValue)} ${drawback.label}`,
      apply(stats, game) {
        for (const [config, value] of [[primary, primaryValue], [secondary, secondaryValue], [drawback, drawbackValue]]) {
          if (config.stat === 'speed') stats.speed *= 1 + value / 100;
          else stats[config.stat] += value;
        }
        if (primary.stat === 'maxHp') game.player.hp = Math.min(stats.maxHp, game.player.hp + primaryValue);
      },
    };
  });
  return items;
}
