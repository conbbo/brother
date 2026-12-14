const STORAGE_KEY = 'brotato-custom-content-v1';
export function loadCustomContent() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { characters: [], items: [], weapons: [] }; } catch { return { characters: [], items: [], weapons: [] }; } }
export function saveCustomContent(content) { localStorage.setItem(STORAGE_KEY, JSON.stringify(content)); }
export function makeCustomItem(data) {
  const bonuses = Object.fromEntries(Object.entries(data.bonuses || {}).filter(([, value]) => Number(value)));
  return { id: data.id, name: data.name, icon: data.icon || '✨', detail: data.detail, price: Math.max(0, Number(data.price) || 0), custom: true, apply(stats, game) {
    for (const [stat, value] of Object.entries(bonuses)) { if (stat === 'speed') stats.speed *= 1 + value / 100; else stats[stat] = (stats[stat] || 0) + value; }
    if (bonuses.maxHp) game.player.hp = Math.max(1, Math.min(stats.maxHp, game.player.hp + bonuses.maxHp));
  } };
}
export function makeCustomCharacter(data) {
  const stats = data.stats || {};
  return { id: data.id, name: data.name, icon: data.icon || '🥔', detail: data.detail, weapon: data.weapons[0], custom: true, startingWeapons: data.weapons, startingItems: data.items || [], special: data.special || 'none', apply(playerStats, game) {
    for (const stat of ['maxHp','damage','attackSpeed','armor','regeneration','crit','dodge']) playerStats[stat] += Number(stats[stat]) || 0;
    playerStats.speed *= 1 + (Number(stats.speed) || 0) / 100; game.player.hp = playerStats.maxHp;
    if (data.special === 'magnet') playerStats.pickupRange += 250;
    if (data.special === 'recovery') playerStats.regeneration += 5;
    if (data.special === 'berserk') { playerStats.damage += 30; playerStats.armor -= 5; }
    if (data.special === 'rich') game.materials += 200;
    if (data.special === 'phantom') playerStats.dodge += 20;
  } };
}
export function registerCustomContent(content, { CHARACTERS, ITEMS, WEAPONS }) {
  for (const weapon of content.weapons || []) WEAPONS[weapon.id] = { ...weapon, type: weapon.type || 'ranged', custom: true };
  for (const item of content.items || []) ITEMS[item.id] = makeCustomItem(item);
  for (const character of content.characters || []) CHARACTERS[character.id] = makeCustomCharacter(character);
}
