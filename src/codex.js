import { loadCustomContent, saveCustomContent } from './custom.js';
import { CLASSIC_CHARACTERS, CLASSIC_ITEMS } from './classic.js';
const statLabels = { maxHp: '最大生命', damage: '% 伤害', attackSpeed: '% 攻速', armor: '护甲', regeneration: '生命再生/秒', speed: '% 移速', crit: '% 暴击', dodge: '% 闪避', range: '范围', harvesting: '收获', pickupRange: '拾取范围', lifesteal: '% 吸血' };
const input = (label, key, value = '', type = 'text') => `<label>${label}<input name="${key}" type="${type}" value="${value ?? ''}" ${type === 'number' ? 'step="any"' : ''}></label>`;
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
export function initCodex({ CHARACTERS, ITEMS, WEAPONS, ENEMIES, ENEMY_GUIDE }) {
  const dialog = document.querySelector('#codex'); const content = document.querySelector('#codex-content');
  let tab = 'characters'; let editing = null; const custom = loadCustomContent();
  document.querySelector('#open-codex').addEventListener('click', () => { editing = null; render(); dialog.showModal(); });
  document.querySelector('#close-codex').addEventListener('click', () => dialog.close());
  document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => { tab = button.dataset.tab; editing = null; render(); }));
  function render() {
    document.querySelectorAll('[data-tab]').forEach(button => button.classList.toggle('active', button.dataset.tab === tab));
    if (tab === 'enemies') {
      content.innerHTML = `<div class="codex-toolbar"><span>${Object.keys(ENEMIES).length} 种怪物 · 基础属性（第1波、难度1）</span><span class="editor-note">实战生命随波次与难度成长，伤害随波次与危险等级提高</span></div><div class="codex-grid">${ENEMY_GUIDE.map(guide => { const enemy = ENEMIES[guide.type]; return `<article class="codex-entry enemy-codex-entry"><span>${guide.icon}</span><strong>${guide.name}</strong><small class="enemy-stats">生命 ${enemy.hp} · 移速 ${enemy.speed}<br>伤害 ${enemy.damage} · 体型 ${enemy.radius}</small><small>${guide.detail}</small></article>`; }).join('')}</div>`;
      return;
    }
    const data = tab === 'characters' ? CHARACTERS : tab === 'items' ? ITEMS : WEAPONS;
    const classicData = tab === 'characters' ? CLASSIC_CHARACTERS : tab === 'items' ? CLASSIC_ITEMS : { knife: 1, fist: 1, axe: 1, pistol: 1, smg: 1, shotgun: 1, revolver: 1, wand: 1, flamethrower: 1 };
    content.innerHTML = `<div class="codex-toolbar"><span>${Object.keys(data).length} 项内容 · 自定义仅用于沙盒</span><button class="action primary" data-new>+ 自定义${tab === 'characters' ? '角色' : tab === 'items' ? '道具' : '武器'}</button></div><div class="codex-grid">${Object.values(data).map(entry => `<article class="codex-entry"><span>${entry.icon || '📦'}</span><strong>${escapeHtml(entry.name)}</strong><b class="tag">${entry.custom?'自定义':classicData[entry.id]?'原版对齐 · 简化实现':'沙盒扩展'}</b><small>${escapeHtml(entry.detail || `${entry.damage} 伤害 · ${entry.cooldown}秒冷却 · ${entry.type === 'melee' ? '近战' : '远程'}`)}</small>${entry.custom ? `<button class="action" data-edit="${entry.id}">编辑</button>` : ''}</article>`).join('')}</div>`;
    content.querySelector('[data-new]').addEventListener('click', () => { editing = null; renderEditor(); });
    content.querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => { editing = custom[tab].find(entry => entry.id === button.dataset.edit); renderEditor(); }));
  }
  function renderEditor() {
    const data = editing || {};
    let fields = input('名称', 'name', data.name) + input('图标（Emoji）', 'icon', data.icon || '✨');
    if (tab === 'characters') {
      fields += ['maxHp', 'damage', 'attackSpeed', 'armor', 'regeneration', 'speed', 'crit', 'dodge'].map(stat => input(statLabels[stat], `stat_${stat}`, data.stats?.[stat] || 0, 'number')).join('');
      fields += `<label class="wide">特殊机制<select name="special">${[['none','无'],['magnet','超大材料磁吸范围'],['recovery','每秒额外回复5生命'],['berserk','狂战：+30%伤害，-5护甲'],['rich','开局额外200材料'],['phantom','幻影：额外20%闪避']].map(([id,name])=>`<option value="${id}" ${data.special===id?'selected':''}>${name}</option>`).join('')}</select></label>`;
      fields += `<div class="wide"><label>初始武器（可多选）</label><div class="editor-checks">${Object.values(WEAPONS).map(weapon=>`<label><input type="checkbox" name="weapons" value="${weapon.id}" ${data.weapons?.includes(weapon.id)?'checked':''}>${weapon.icon}${escapeHtml(weapon.name)}</label>`).join('')}</div></div>`;
      fields += `<div class="wide"><label>初始道具（可多选）</label><div class="editor-checks">${Object.values(ITEMS).map(item=>`<label><input type="checkbox" name="items" value="${item.id}" ${data.items?.includes(item.id)?'checked':''}>${item.icon}${escapeHtml(item.name)}</label>`).join('')}</div></div>`;
    } else if (tab === 'items') { fields += input('商店价格', 'price', data.price ?? 20, 'number'); fields += Object.entries(statLabels).map(([stat,label])=>input(`${label}（可填负数）`, `bonus_${stat}`, data.bonuses?.[stat] || 0, 'number')).join(''); }
    else {
      fields += input('伤害', 'damage', data.damage ?? 10, 'number') + input('每次冷却（秒，0.1即每秒10次）', 'cooldown', data.cooldown ?? 1, 'number') + input('攻击范围', 'range', data.range ?? 450, 'number') + input('弹丸数量', 'pellets', data.pellets ?? 1, 'number') + input('穿透次数', 'pierce', data.pierce ?? 0, 'number') + input('连锁目标数', 'chain', data.chain ?? 0, 'number') + input('价格', 'price', data.price ?? 25, 'number') + `<label>类型<select name="type"><option value="ranged" ${data.type!=='melee'?'selected':''}>远程</option><option value="melee" ${data.type==='melee'?'selected':''}>近战</option></select></label><label><input type="checkbox" name="burn" ${data.burn?'checked':''}> 附带燃烧</label>`;
    }
    content.innerHTML = `<form class="editor"><h3>${editing ? '编辑' : '创建'}自定义${tab === 'characters' ? '角色' : tab === 'items' ? '道具' : '武器'}</h3><p class="editor-note wide">数值会真实应用到游戏。武器每秒攻击次数 = 1 ÷ 冷却时间；自定义武器也会进入商店池。</p>${fields}<div class="editor-actions"><button class="action primary" type="submit">保存</button><button class="action" type="button" data-cancel>返回图鉴</button>${editing?'<button class="action" type="button" data-delete>删除</button>':''}</div></form>`;
    content.querySelector('[data-cancel]').addEventListener('click', render);
    content.querySelector('[data-delete]')?.addEventListener('click', () => { const next = loadCustomContent(); next[tab] = next[tab].filter(entry=>entry.id!==editing.id); saveCustomContent(next); location.reload(); });
    content.querySelector('form').addEventListener('submit', event => {
      event.preventDefault(); const form = new FormData(event.currentTarget); const id = editing?.id || `custom_${Date.now()}`;
      const entry = { id, name: form.get('name')?.trim() || '未命名', icon: form.get('icon') || '✨' };
      if (tab === 'characters') {
        entry.stats = Object.fromEntries(['maxHp','damage','attackSpeed','armor','regeneration','speed','crit','dodge'].map(stat=>[stat,Number(form.get(`stat_${stat}`))]));
        entry.special = form.get('special'); entry.weapons = form.getAll('weapons'); entry.items = form.getAll('items'); if (!entry.weapons.length) entry.weapons = ['knife'];
        const specialNames = { magnet:'超大磁吸', recovery:'高速再生', berserk:'狂战', rich:'富有', phantom:'幻影' };
        entry.detail = `生命修正 ${entry.stats.maxHp} · 伤害 ${entry.stats.damage}%${specialNames[entry.special] ? ` · ${specialNames[entry.special]}` : ''}`;
      } else if (tab === 'items') {
        entry.price = Math.max(0, Number(form.get('price')) || 0);
        entry.bonuses = Object.fromEntries(Object.keys(statLabels).map(stat=>[stat,Number(form.get(`bonus_${stat}`))]));
        entry.detail = Object.entries(entry.bonuses).filter(([,value])=>value).map(([stat,value])=>`${value>0?'+':''}${value} ${statLabels[stat]}`).join(' · ') || '无数值变化';
      } else {
        Object.assign(entry, Object.fromEntries(['damage','cooldown','range','pellets','pierce','chain','price'].map(key=>[key,Number(form.get(key))])), { type:form.get('type'), burn:form.get('burn')?3:0, color:'#b9f5df' });
        entry.cooldown = Math.max(0.02, entry.cooldown); entry.pellets = Math.max(1, Math.round(entry.pellets)); entry.damage = Math.max(0, entry.damage);
      }
      const next = loadCustomContent(); const index = next[tab].findIndex(item=>item.id===id); if(index>=0)next[tab][index]=entry;else next[tab].push(entry);
      saveCustomContent(next); location.reload();
    });
  }
  render();
}
