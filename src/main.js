import { createGame, stepGame, chooseUpgrade, buyShopItem, nextWave, rollShop, recycleWeapon, combineWeapons, rerollUpgrades, chooseCrateReward, sellCrateReward, restartRun, experienceProgress, WEAPONS, UPGRADES, ITEMS, CHARACTERS, CLASSIC_CHARACTERS, ENEMIES, ENEMY_GUIDE, CLASSIC_ENEMY_GUIDE, weaponSynergies, startingArsenal, gameItems } from './game.js';
import { registerCustomContent } from './custom.js';
import { initCodex } from './codex.js';

const canvas = document.querySelector('#game');
const context = canvas.getContext('2d');
const overlay = document.querySelector('#overlay');
registerCustomContent(JSON.parse(localStorage.getItem('brotato-custom-content-v1') || '{"characters":[],"items":[],"weapons":[]}'), { CHARACTERS, ITEMS, WEAPONS });
const keys = new Set();
let selectedCharacter = 'balanced';
let selectedDanger = 0;
let selectedMode = 'classic';
let selectedEndless = false;
let game = createGame(Date.now(), selectedCharacter, selectedDanger, { mode: selectedMode });
game.phase = 'menu';
let lastTime = performance.now();
initCodex({ CHARACTERS, ITEMS, WEAPONS, ENEMIES, ENEMY_GUIDE });

function restart() {
  game = createGame(Date.now(), selectedCharacter, selectedDanger, { mode: selectedMode, endless: selectedEndless });
  overlay.classList.add('hidden');
}
function saveClassicVictory() {
  if (game.mode !== 'classic' || game.phase !== 'victory' || game.progressSaved) return;
  game.progressSaved = true;
  let progress; try { progress = JSON.parse(localStorage.getItem('brotato-classic-progress-v1') || '{}'); } catch { progress = {}; }
  progress[game.characterId] = { reward: CLASSIC_CHARACTERS[game.characterId].unlock, highestDanger: Math.max(game.danger, progress[game.characterId]?.highestDanger || 0) };
  localStorage.setItem('brotato-classic-progress-v1', JSON.stringify(progress)); game.unlockedReward = CLASSIC_CHARACTERS[game.characterId].unlock;
}
function saveEndlessRecord() { if (!game.endless) return 0; const best = Math.max(game.wave, Number(localStorage.getItem('brotato-endless-best')) || 0); localStorage.setItem('brotato-endless-best', best); return best; }
function togglePause() {
  if (game.phase !== 'combat' && game.phase !== 'paused') return;
  game.phase = game.phase === 'combat' ? 'paused' : 'combat';
  keys.clear();
  renderOverlay();
  updateHud();
}
function renderOverlay() {
  overlay.classList.toggle('hidden', game.phase === 'combat');
  if (game.phase === 'combat') return;
  if (game.phase === 'menu') { const roster=selectedMode==='classic'?CLASSIC_CHARACTERS:CHARACTERS; const dangers=selectedMode==='classic'?[0,1,2,3,4,5]:[1,2,3,4,5,6]; overlay.innerHTML = `<div class="panel setup-panel"><span class="eyebrow">CHOOSE YOUR POTATO</span><h2>准备出发</h2><div class="danger-picker"><button class="${selectedMode==='classic'?'selected':''}" data-content-mode="classic">经典模式 · 六角色</button><button class="${selectedMode==='sandbox'?'selected':''}" data-content-mode="sandbox">沙盒模式 · 全内容</button></div><p>${selectedMode==='classic'?'原版构筑与奖惩的精简复刻 · 30件精选道具 · 前5波降低压力':'保留扩展角色、自定义工坊、武器羁绊和无尽模式'}</p><div class="character-grid">${Object.entries(roster).map(([id,character])=>`<button class="character-card ${selectedCharacter===id?'selected':''}" data-character="${id}"><span class="char-icon">${character.icon}</span><strong>${character.name}</strong><small>${character.detail}</small><span class="starting-weapons">推荐：${character.recommended||'自由构筑'}<br>初始：${(selectedMode==='classic'?character.startingWeapons||[character.weaponChoices[0]]:startingArsenal(id)).map(weapon=>`${WEAPONS[weapon]?.icon||'⚔️'} ${WEAPONS[weapon]?.name||weapon}`).join(' · ')}</span></button>`).join('')}</div><span class="eyebrow">DANGER LEVEL</span><div class="danger-picker">${dangers.map(level=>`<button class="${selectedDanger===level?'selected':''}" data-danger="${level}">${level}</button>`).join('')}</div>${selectedMode==='sandbox'?`<span class="eyebrow">GAME MODE</span><div class="danger-picker"><button class="${!selectedEndless?'selected':''}" data-mode="standard">标准 · 20波</button><button class="${selectedEndless?'selected':''}" data-mode="endless">无尽 · 持续增强</button></div>`:''}<div class="panel-actions"><button class="action" data-action="codex">打开图鉴与自定义</button><button class="action primary" data-action="start">开始游戏</button></div></div>`; }
  else if (game.phase === 'paused') overlay.innerHTML = '<div class="panel pause-panel"><span class="eyebrow">GAME PAUSED</span><h2>战斗已暂停</h2><p>战斗计时、敌人、投射物与角色移动均已冻结。</p><div class="panel-actions"><button class="action primary" data-action="resume">继续战斗</button><button class="action" data-action="menu">返回角色选择</button></div><p class="pause-hint">按 <kbd>SPACE</kbd> 继续 · 返回角色选择后将开始全新一局</p></div>';
  else if (game.phase === 'upgrade') overlay.innerHTML = `<div class="panel"><span class="eyebrow">WAVE ${game.wave} CLEARED</span><h2>选择一项强化</h2><p>LEVEL ${game.level} · ◆ ${game.materials}${game.pendingUpgrades>1?` · 还需选择 ${game.pendingUpgrades-1} 次`:''}${game.pendingCrates?` · 升级后开启 ${game.pendingCrates} 个宝箱`:''}</p><div class="cards">${game.upgrades.map((item,index)=>`<button class="card" data-upgrade="${index}"><span class="icon">✦</span><strong>${item.name}</strong><small>${item.detail}</small></button>`).join('')}</div><div class="panel-actions"><button class="action" data-action="reroll-upgrades" ${game.materials<Math.max(1,game.wave)?'disabled':''}>刷新强化 ◆ ${Math.max(1,game.wave)}</button></div></div>`;
  else if (game.phase === 'crate') overlay.innerHTML = `<div class="panel"><span class="eyebrow">TREASURE CHEST</span><h2>宝箱奖励二选一</h2><p>剩余 ${game.pendingCrates} 个宝箱 · 选择道具或出售宝箱</p><div class="cards">${game.crateChoices.map((item,index)=>`<button class="card" data-crate="${index}"><span class="icon">${item.icon||'📦'}</span><strong>${item.name}</strong><small>${item.detail}</small></button>`).join('')}</div><div class="panel-actions"><button class="action" data-action="sell-crate">卖掉宝箱</button></div></div>`;
  else if (game.phase === 'shop') overlay.innerHTML = `<div class="panel shop-panel"><span class="eyebrow">WAVE ${game.wave} / SHOP</span><h2>补给商店 <small style="color:#cee99c">◆ ${game.materials}${game.mode==='sandbox'?`　◈ ${game.specialMaterials}`:''}</small></h2><p class="shop-guide"><strong>合成：</strong>购买同名同阶武器凑成 2 把，点击下方高亮的「合成」按钮，获得 1 把高一阶武器。锁定可保留商品到下一波。</p><div class="cards">${game.shop.map((item,index)=>{const data=item.kind==='weapon'?WEAPONS[item.id]:gameItems(game)[item.id]||UPGRADES.find(entry=>entry.id===item.id)||item;const owned=item.kind==='weapon'?game.weapons.filter(weapon=>weapon.id===item.id&&weapon.tier===(item.tier||1)).length:game.inventory.find(ownedItem=>ownedItem.id===item.id)?.count||0;const pair=item.kind==='weapon'&&owned===1;return `<div class="shop-card"><button class="shop-lock ${item.locked?'locked':''}" data-lock="${index}">${item.locked?'🔒 已锁定':'🔓 锁定'}</button><button class="card ${pair?'pair-card':''}" data-buy="${index}" ${item.sold||game.materials<item.price?'disabled':''}><span class="icon">${data.icon||'📦'}</span><strong>${item.sold?'已购买':`${data.name}${item.kind==='weapon'?` ${['','Ⅰ','Ⅱ','Ⅲ'][item.tier||1]}`:''}`}</strong><small class="item-detail">${item.kind==='weapon'?`${Math.round(data.damage*(1+((item.tier||1)-1)*0.85))} 伤害 · ${data.cooldown}s 冷却 · ${data.range} 范围${data.pierce?` · 穿透 ${data.pierce}`:''}${data.pellets?` · ${data.pellets} 弹丸`:''}${data.chain?` · 连锁 ${data.chain}`:''}${data.burn?' · 燃烧':''}`:data.detail}</small><span class="owned-badge">已有 ${owned}${pair?' · 购买后可合成':''}</span><span class="price">◆ ${item.price}</span></button></div>`}).join('')}</div><div class="loadout-actions">${game.weapons.map((weapon,index)=>{const canCombine=weapon.tier<4&&game.weapons.some((other,otherIndex)=>otherIndex!==index&&other.id===weapon.id&&other.tier===weapon.tier);return `<button class="action ${canCombine?'combine':''}" data-combine="${index}" ${canCombine?'':'disabled'}>${WEAPONS[weapon.id].name} ${['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'][weapon.tier]}${canCombine?` · 合成 ${['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'][weapon.tier+1]} 阶`:''}</button><button class="action recycle" data-recycle="${index}" ${game.weapons.length<=1?'disabled':''}>回收 ${WEAPONS[weapon.id].name}</button>`}).join('')}</div>${shopLoadout()}<details class="item-catalog"><summary>浏览本模式道具图鉴 · ${Object.keys(gameItems(game)).length} 件</summary><div>${Object.values(gameItems(game)).map(item=>`<span>${item.icon||'📦'} <strong>${item.name}</strong><small>${item.detail}</small></span>`).join('')}</div></details><div class="panel-actions">${game.mode==='sandbox'?`<button class="action" data-action="heal" ${game.specialMaterials<1||game.player.hp>=game.stats.maxHp?'disabled':''}>核心修复 +20 HP ◈1</button>`:''}<button class="action" data-action="reroll" ${game.materials<game.wave?'disabled':''}>刷新 ◆ ${game.wave}</button><button class="action primary" data-action="next">开始第 ${game.wave+1} 波 →</button></div></div>`;
  else { saveClassicVictory(); const killer = ENEMY_GUIDE.find(enemy=>enemy.type===game.lastDamageSource); overlay.innerHTML = `<div class="panel shop-panel"><span class="eyebrow">RUN COMPLETE</span><div class="result">${game.phase==='victory'?'胜利':'阵亡'}</div><h2>${game.phase==='victory'?'你撑过了 20 波':'这次只到第 '+game.wave+' 波'}</h2><p>击杀 ${game.kills} · 等级 ${game.level} · 剩余材料 ${game.materials}</p>${game.unlockedReward?`<div class="death-cause">通关记录已保存 · 角色奖励：<strong>${gameItems(game)[game.unlockedReward]?.name||game.unlockedReward}</strong></div>`:''}${game.phase==='defeat'?`<div class="death-cause">${killer?.icon||'💀'} 致命伤害来源：<strong>${killer?.name||'未知怪物'}</strong></div>`:''}${shopLoadout()}<details class="death-stats" open><summary>本局最终属性</summary><div>${finalStats()}</div></details><div class="panel-actions"><button class="action primary" data-action="restart">再来一局</button></div></div>`; }
}

function finalStats() {
  const stats = [['生命',game.stats.maxHp],['伤害',game.stats.damage+'%'],['近战',game.stats.meleeDamage],['远程',game.stats.rangedDamage],['元素',game.stats.elementalDamage],['攻速',game.stats.attackSpeed+'%'],['护甲',game.stats.armor],['暴击',game.stats.crit+'%'],['闪避',game.stats.dodge+'%'],['再生',game.stats.regeneration.toFixed(2)+'/s'],['吸血',game.stats.lifesteal+'%'],['移速',Math.round(game.stats.speed)],['范围',game.stats.range],['幸运',game.stats.luck],['收获',game.stats.harvesting],['拾取',game.stats.pickupRange]];
  return stats.map(([name,value])=>`<span>${name}<strong>${value}</strong></span>`).join('');
}

function shopLoadout() {
  const weapons = game.weapons.map(weapon => { const data = WEAPONS[weapon.id]; return `<div class="owned-entry"><span>${data.icon}</span><div><strong>${data.name} ${['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'][weapon.tier]}</strong><small>${Math.round(data.damage*(1+(weapon.tier-1)*0.85))} 伤害 · ${data.cooldown}s 冷却 · ${data.type==='melee'?'近战':'远程'}</small></div></div>`; }).join('');
  const items = game.inventory.map(owned => { const data = gameItems(game)[owned.id] || UPGRADES.find(item=>item.id===owned.id); return `<div class="owned-entry"><span>${data.icon||'📦'}</span><div><strong>${data.name} ×${owned.count}</strong><small>${data.detail}</small></div></div>`; }).join('');
  return `<div class="shop-loadout"><section><h3>已拥有武器 · ${game.weapons.length}/6</h3><div class="owned-list">${weapons||'<span class="owned-empty">尚未拥有武器</span>'}</div></section><section><h3>已拥有道具 · ${game.inventory.reduce((sum,item)=>sum+item.count,0)}</h3><div class="owned-list">${items||'<span class="owned-empty">尚未购买或获得道具</span>'}</div></section></div>`;
}

overlay.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  if (button.dataset.character) { selectedCharacter = button.dataset.character; }
  else if (button.dataset.contentMode) { selectedMode=button.dataset.contentMode; selectedCharacter='balanced'; selectedDanger=selectedMode==='classic'?0:1; if(selectedMode==='classic')selectedEndless=false; }
  else if (button.dataset.danger) { selectedDanger = Number(button.dataset.danger); }
  else if (button.dataset.mode) { selectedEndless = button.dataset.mode === 'endless'; game.endless = selectedEndless; }
  else if (button.dataset.lock !== undefined) { const item=game.shop[Number(button.dataset.lock)]; if(item&&!item.sold)item.locked=!item.locked; }
  else if (button.dataset.action === 'start') restart();
  else if (button.dataset.action === 'codex') document.querySelector('#open-codex').click();
  else if (button.dataset.action === 'menu') { game.phase='menu'; }
  else if (button.dataset.upgrade !== undefined) chooseUpgrade(game, Number(button.dataset.upgrade));
  else if (button.dataset.crate !== undefined) chooseCrateReward(game, Number(button.dataset.crate));
  else if (button.dataset.action === 'sell-crate') sellCrateReward(game);
  else if (button.dataset.action === 'reroll-upgrades') rerollUpgrades(game);
  else if (button.dataset.buy !== undefined) buyShopItem(game, Number(button.dataset.buy));
  else if (button.dataset.combine !== undefined) combineWeapons(game, Number(button.dataset.combine));
  else if (button.dataset.recycle !== undefined) recycleWeapon(game, Number(button.dataset.recycle));
  else if (button.dataset.action === 'reroll' && game.materials >= game.wave) { game.materials -= game.wave; rollShop(game); }
  else if (button.dataset.action === 'heal' && game.specialMaterials > 0) { game.specialMaterials--; game.player.hp = Math.min(game.stats.maxHp, game.player.hp + 20); }
  else if (button.dataset.action === 'next') nextWave(game);
  else if (button.dataset.action === 'resume') togglePause();
  else if (button.dataset.action === 'restart') game = restartRun(game);
  renderOverlay(); updateHud();
});
document.querySelector('#pause').addEventListener('click', togglePause);
window.addEventListener('keydown', event => { if (event.code === 'Space') { event.preventDefault(); if (!event.repeat) togglePause(); return; } keys.add(event.code); });
window.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('blur', () => { keys.clear(); if (game.phase === 'combat') { game.phase = 'paused'; renderOverlay(); } });

function updateHud() {
  const pauseButton = document.querySelector('#pause');
  pauseButton.textContent = game.phase === 'paused' ? '▶' : 'Ⅱ';
  pauseButton.title = game.phase === 'paused' ? '继续战斗（空格键）' : '暂停战斗（空格键）';
  pauseButton.setAttribute('aria-label', pauseButton.title);
  pauseButton.setAttribute('aria-pressed', String(game.phase === 'paused'));
  document.querySelector('#character-name').textContent = (game.mode==='classic'?CLASSIC_CHARACTERS:CHARACTERS)[game.characterId].name;
  document.querySelector('#danger-level').textContent = game.danger;
  document.querySelector('#game-mode').textContent = game.mode==='classic'?'经典 · 20波':game.endless ? `沙盒无尽 · 最高 ${Math.max(game.wave, Number(localStorage.getItem('brotato-endless-best')) || 0)} 波` : '沙盒 · 20波';
  if (game.phase === 'defeat') saveEndlessRecord();
  document.querySelector('#hp').textContent = `${Math.ceil(game.player.hp)} / ${game.stats.maxHp}`;
  document.querySelector('#health').style.width = `${Math.max(0,game.player.hp/game.stats.maxHp*100)}%`;
  document.querySelector('#wave').textContent = String(game.wave).padStart(2,'0');
  document.querySelector('#wave-limit').textContent = game.endless ? '/ ∞' : '/ 20';
  document.querySelector('#timer').textContent = Math.max(0,Math.ceil(game.duration-game.waveTime));
  document.querySelector('#materials').textContent = game.materials;
  const experience = experienceProgress(game);
  document.querySelector('#experience').textContent = game.mode === 'classic' ? `LV ${experience.level} · XP ${experience.experience} / ${experience.required}` : `LV ${experience.level}`;
  document.querySelector('#stats').textContent = `伤害 +${game.stats.damage}% · 攻速 +${game.stats.attackSpeed}% · 暴击 ${game.stats.crit}% · 闪避 ${game.stats.dodge}% · 再生 ${game.stats.regeneration.toFixed(2)}/s`;
  document.querySelector('#inventory').innerHTML = game.inventory.length ? game.inventory.map(item=>{const data=gameItems(game)[item.id]||UPGRADES.find(upgrade=>upgrade.id===item.id);return `<div class="equipment-item"><span>${data.icon||'📦'}</span><div><strong>${data.name} ×${item.count}</strong><small>${data.detail}</small></div></div>`}).join('') : '<small>尚未获得道具 · 宝箱和商店可获取</small>';
  const statCells=[['最大生命',game.stats.maxHp],['生命再生',game.stats.regeneration.toFixed(2)+'/s'],['伤害',game.stats.damage+'%'],['近战伤害',game.stats.meleeDamage],['远程伤害',game.stats.rangedDamage],['元素伤害',game.stats.elementalDamage],['攻击速度',game.stats.attackSpeed+'%'],['暴击率',game.stats.crit+'%'],['攻击范围',game.stats.range],['护甲',game.stats.armor],['闪避',game.stats.dodge+'%'],['移动速度',Math.round(game.stats.speed)],['生命窃取',game.stats.lifesteal+'%'],['幸运',game.stats.luck],['收获',game.stats.harvesting],['拾取范围',game.stats.pickupRange]];
  document.querySelector('#stats-grid').innerHTML=statCells.map(([name,value])=>`<div class="stat-cell"><span>${name}</span><strong>${value}</strong></div>`).join('');
  const boss = game.enemies.find(enemy => enemy.type === 'boss');
  document.querySelector('#boss-hud').classList.toggle('hidden', !boss);
  if (boss) document.querySelector('#boss-health').style.width = `${Math.max(0, boss.hp / boss.maxHp * 100)}%`;
  document.querySelector('#weapons').innerHTML = game.weapons.map(weapon=>`<div class="weapon" title="${WEAPONS[weapon.id].name}">${WEAPONS[weapon.id].icon}<small>${['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'][weapon.tier]}</small></div>`).join('');
  const activeSynergies=weaponSynergies(game);
  document.querySelector('#synergies').innerHTML=game.mode==='classic'?'<span class="synergy inactive">经典模式：同名同阶武器可在商店合成升级</span>':activeSynergies.length?activeSynergies.map(synergy=>`<span class="synergy level-${synergy.level}">${synergy.icon} ${synergy.name} ${synergy.count}/6 · ${synergy.detail||`+${synergy.damage}% 伤害${synergy.speed?` · -${synergy.speed}% 冷却`:''}`}</span>`).join(''):'<span class="synergy inactive">同名武器 2/4/6 把：+10%/25%/50% 伤害 · 同类型 3/6 把激活套装</span>';
  const encountered=new Set(game.enemies.map(enemy=>enemy.type));
  document.querySelector('#encountered-count').textContent=`本波遭遇 ${encountered.size} 种`;
  document.querySelector('#enemy-guide-list').innerHTML=(game.mode==='classic'?CLASSIC_ENEMY_GUIDE:ENEMY_GUIDE).map(enemy=>`<div class="enemy-entry ${encountered.has(enemy.type)?'active':''}"><span>${enemy.icon}</span><div><strong>${enemy.name}${encountered.has(enemy.type)?' · 本波出现':''}</strong><small>${enemy.detail}</small></div></div>`).join('');
}

function draw() {
  context.save();
  if(game.phase==='combat'&&game.shake>0)context.translate((Math.random()-.5)*game.shake*18,(Math.random()-.5)*game.shake*18);
  context.clearRect(0,0,1200,700);
  const gradient=context.createRadialGradient(600,350,30,600,350,700);gradient.addColorStop(0,'#3b5639');gradient.addColorStop(1,'#1d3026');context.fillStyle=gradient;context.fillRect(0,0,1200,700);
  context.strokeStyle='#ffffff08';context.lineWidth=1;
  for(let x=0;x<1200;x+=50){context.beginPath();context.moveTo(x,0);context.lineTo(x,700);context.stroke()}
  for(let y=0;y<700;y+=50){context.beginPath();context.moveTo(0,y);context.lineTo(1200,y);context.stroke()}
  for(let index=0;index<35;index++){const x=(index*193)%1150+25;const y=(index*97)%650+25;context.fillStyle='#a7c48b15';context.beginPath();context.arc(x,y,2+(index%3),0,Math.PI*2);context.fill()}
  context.strokeStyle='#a1b77b';context.lineWidth=4;context.strokeRect(2,2,1196,696);
  for(const hazard of game.hazards){context.strokeStyle=`rgba(255,105,70,${hazard.life})`;context.lineWidth=18;context.setLineDash([15,10]);context.beginPath();context.moveTo(hazard.x,hazard.y);context.lineTo(hazard.x+hazard.dx*600,hazard.y+hazard.dy*600);context.stroke();context.setLineDash([])}
  for(const pickup of game.pickups){context.save();context.translate(pickup.x,pickup.y);context.shadowBlur=12;context.shadowColor=pickup.kind==='heal'?'#7dffac':pickup.kind==='crate'?'#ffc86c':'#d1ed84';if(pickup.kind==='heal'){context.fillStyle='#8ce7a5';context.fillRect(-9,-4,18,8);context.fillRect(-4,-9,8,18)}else if(pickup.kind==='crate'){context.font='22px serif';context.textAlign='center';context.fillText('🎁',0,7)}else{context.fillStyle=pickup.kind==='special'?'#a7bcff':'#d1ed84';context.rotate(Math.PI/4);context.fillRect(-5,-5,10,10)}context.restore()}
  for(const enemy of game.enemies){
    const colors={chaser:'#d9755b',brute:'#a95843',charger:'#e9a54f',dashShooter:'#ef755f',shooter:'#9a7cd3',splitter:'#76bfa5',mini:'#d3a179',elite:'#dd7ac2',boss:'#b7434b',tree:'#638747'};
    context.save();context.translate(enemy.x,enemy.y);context.shadowBlur=enemy.type==='boss'||enemy.type==='elite'?20:5;context.shadowColor=colors[enemy.type];
    if(enemy.windup>0){context.strokeStyle='#ff8b64';context.lineWidth=4;context.beginPath();context.arc(0,0,enemy.radius+12,0,Math.PI*2);context.stroke()}
    if(enemy.type==='tree'){context.fillStyle='#72563b';context.fillRect(-6,0,12,26);context.fillStyle=enemy.hit>0?'#fff':colors.tree;for(const [x,y,r] of [[0,-12,22],[-14,-3,15],[14,-3,15]]){context.beginPath();context.arc(x,y,r,0,Math.PI*2);context.fill()}}
    else{context.fillStyle=enemy.hit>0?'#fff':colors[enemy.type];context.beginPath();if(enemy.type==='charger'||enemy.type==='dashShooter'){context.moveTo(enemy.radius,0);context.lineTo(-enemy.radius,enemy.radius*.8);context.lineTo(-enemy.radius,-enemy.radius*.8);context.closePath()}else context.arc(0,0,enemy.radius,0,Math.PI*2);context.fill();if(enemy.type==='brute'||enemy.type==='boss'){context.strokeStyle='#f6c687';context.lineWidth=5;context.beginPath();context.moveTo(-enemy.radius*.6,-enemy.radius*.5);context.lineTo(-enemy.radius,-enemy.radius*1.1);context.moveTo(enemy.radius*.6,-enemy.radius*.5);context.lineTo(enemy.radius,-enemy.radius*1.1);context.stroke()}context.fillStyle='#202821';context.beginPath();context.arc(-enemy.radius*.3,-3,2.5,0,Math.PI*2);context.arc(enemy.radius*.3,-3,2.5,0,Math.PI*2);context.fill();if(enemy.type==='shooter'||enemy.type==='dashShooter'){context.strokeStyle=enemy.type==='dashShooter'?'#ffcf88':'#e5d5ff';context.lineWidth=3;context.beginPath();context.arc(0,0,enemy.radius+5,0,Math.PI*2);context.stroke()}}
    context.restore();
    if(enemy.type==='boss'||enemy.hp<enemy.maxHp){context.fillStyle='#17221a';context.fillRect(enemy.x-18,enemy.y-enemy.radius-9,36,3);context.fillStyle='#dc9475';context.fillRect(enemy.x-18,enemy.y-enemy.radius-9,36*Math.max(0,enemy.hp/enemy.maxHp),3)}
  }
  for(const projectile of game.projectiles){context.fillStyle=projectile.color||'#ffe99c';context.shadowBlur=8;context.shadowColor=context.fillStyle;context.beginPath();context.arc(projectile.x,projectile.y,4,0,Math.PI*2);context.fill();context.shadowBlur=0}
  for(const projectile of game.enemyProjectiles){context.fillStyle='#ff786c';context.shadowBlur=12;context.shadowColor='#ff5346';context.beginPath();context.arc(projectile.x,projectile.y,6,0,Math.PI*2);context.fill();context.shadowBlur=0}
  for(const weapon of game.weapons){if(weapon.flash>0&&WEAPONS[weapon.id].type==='melee'){context.strokeStyle='#e3f8c5';context.lineWidth=9;context.beginPath();context.arc(game.player.x,game.player.y,75,weapon.angle-1,weapon.angle+1);context.stroke()}}
  context.save();context.translate(game.player.x,game.player.y);
  if(game.player.invulnerable>0&&Math.floor(game.player.invulnerable*15)%2)context.globalAlpha=.35;
  context.fillStyle='#d8c39b';context.beginPath();context.ellipse(0,0,18,21,0,0,Math.PI*2);context.fill();
  context.fillStyle='#eee0bb';context.beginPath();context.ellipse(-3,-5,12,13,-.2,0,Math.PI*2);context.fill();
  context.fillStyle='#26352a';context.beginPath();context.arc(-6,-4,2,0,Math.PI*2);context.arc(5,-4,2,0,Math.PI*2);context.fill();
  context.strokeStyle='#816c4a';context.lineWidth=1.5;context.beginPath();context.arc(0,2,6,0.2,Math.PI-.2);context.stroke();context.restore();
  for(const effect of game.effects){context.globalAlpha=Math.min(1,effect.life*3);if(effect.type==='text'){context.font=`bold ${effect.critical?21:15}px monospace`;context.fillStyle=effect.heal?'#91efaa':effect.critical?'#ffd064':'#fff1b4';context.textAlign='center';context.fillText(effect.text,effect.x,effect.y)}else{context.strokeStyle=effect.type==='hurt'?'#ff8973':effect.color||'#e0a277';context.lineWidth=3;context.beginPath();context.arc(effect.x,effect.y,30*(1-effect.life)+12,0,Math.PI*2);context.stroke()}context.globalAlpha=1}
  context.restore();
}

function frame(now) {
  const dt=Math.min(.05,(now-lastTime)/1000);lastTime=now;
  const input={x:Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),y:Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))};
  const phase=game.phase;stepGame(game,dt,input);draw();updateHud();if(phase!==game.phase)renderOverlay();requestAnimationFrame(frame);
}
renderOverlay();updateHud();requestAnimationFrame(frame);
window.__game = { get state(){return game}, restart };
