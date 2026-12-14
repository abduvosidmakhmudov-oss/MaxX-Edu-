/* ==========================================================================
   MaxX Edu — ext.js
   Speaking Challenge, Drag & Drop, Map Explorer, Admin CRUD, Groups
   ========================================================================== */
(function(){
'use strict';

/* ============== 1. YANGI MEXANIKALAR ============== */

// Speaking Challenge (Web Speech API + fallback)
UI.renderSpeaking = function(){
  const g = this.currentGame;
  if(!this._sp || this._sp.s !== g.start) this._sp = {s:g.start, idx:0};
  const sp = this._sp;
  const words = g.session.words;
  if(sp.idx >= words.length){ this.finishGame(); return; }
  const word = words[sp.idx];
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  document.getElementById('s-game').innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button>
      <div class="pill">🎤 Talaffuz · Lv ${g.lvl}</div>
      <div class="pill">${sp.idx+1}/${words.length}</div>
    </div>
    <div class="qb">
      <div class="mu">Bu so‘zni ovoz chiqarib ayting:</div>
      <div class="q" style="font-size:2rem">${word}</div>
      <button class="btn sm" onclick="UI.speak('${word}')">🔊 Eshiting</button>
    </div>
    <div class="ct">
      ${SR ? `<button class="btn" onclick="UI.startSpeak('${word}')">🎤 Gapirish</button>` : `<p class="mu" style="font-size:.8rem">Bu qurilmada ovoz aniqlash mavjud emas.<br>“Eshiting”ni bosing, takrorlang, keyin “Bajardim”ni bosing.</p>`}
      <div id="speakRes" style="margin-top:10px;min-height:24px"></div>
    </div>
    <div class="ct" style="margin-top:12px">
      <button class="btn sm gh" onclick="UI.spSkip()">O‘tkazish</button>
    </div>`;
};
UI.startSpeak = function(word){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ Game.toast('Ovoz aniqlash yo‘q'); return; }
  const rec = new SR();
  rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
  this.currentGame._speechStart=Date.now();
  document.getElementById('speakRes').innerHTML = '<p class="mu">🎤 Tinglayapman...</p>';
  rec.onresult = (e) => {
    const heard = (e.results[0][0].transcript || '').toLowerCase().trim();
    const ok = heard.split(/\s+/).includes(word.toLowerCase());
    if(ok){
      this._sp.idx++; this.currentGame.correct++;
      Adaptive.record(this.state,this.currentGame.sk.id,word,true,Date.now()-(this.currentGame._speechStart||Date.now()));
      Store.save(this.state);Sync.syncSkill(this.state,this.currentGame.sk.id);Sound.ok();
      document.getElementById('speakRes').innerHTML = `<p style="color:var(--g)">✅ Ajoyib! Eshitildi: "${heard}"</p>`;
      setTimeout(()=>this.renderSpeaking(), 900);
    } else {
      document.getElementById('speakRes').innerHTML = `<p style="color:var(--b)">❌ Eshitildi: "${heard}". Yana urinib ko‘ring yoki “Bajardim”ni bosing.</p>`;
    }
  };
  rec.onerror = (e) => {
    document.getElementById('speakRes').innerHTML = `<p class="mu">Xato: ${e.error}. “Bajardim”ni bosing.</p>`;
  };
  try{ rec.start(); } catch(err){ document.getElementById('speakRes').innerHTML='<p class="mu">Mikrofon ochilmadi</p>'; }
};
UI.spSkip = function(){
  const word=this.currentGame.session.words[this._sp.idx];
  this._sp.idx++; this.currentGame.wrong++;
  Adaptive.record(this.state,this.currentGame.sk.id,word,false,0);Store.save(this.state);Sync.syncSkill(this.state,this.currentGame.sk.id);
  this.renderSpeaking();
};

// Drag & Drop (tap-to-place, mobil uchun)
UI.renderDragDrop = function(){
  const g = this.currentGame; const s = g.session;
  if(!this._dd || this._dd.s !== g.start){
    this._dd = {s:g.start, sel:null, placed:{}};
  }
  const d = this._dd;
  const remaining = s.items.filter(it => !Object.values(d.placed).includes(it.emoji));
  document.getElementById('s-game').innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button>
      <div class="pill">✋ Joylashtirish · Lv ${g.lvl}</div>
      <div class="pill">${Object.keys(d.placed).length}/${s.targets.length}</div>
    </div>
    <p class="mu ct" style="margin-bottom:8px">Elementni tanlab, mos joyga bosing</p>
    <div class="grid g2" style="margin-bottom:10px">
      ${s.targets.map((t,i)=>`
        <div class="sc" style="min-height:76px;cursor:pointer" onclick="UI.ddPlace(${i})">
          <div class="mu" style="font-size:.72rem;text-align:center">${t.label}</div>
          <div style="font-size:1.6rem;text-align:center;margin-top:6px">${d.placed[i]||'⬜'}</div>
        </div>`).join('')}
    </div>
    <div class="card">
      <div class="mu" style="font-size:.74rem">Mavjud elementlar:</div>
      <div class="row" style="margin-top:6px">
        ${remaining.map(it=>`<div class="chip ${d.sel===it.emoji?'sel':''}" onclick="UI.ddSel('${it.emoji}')" style="font-size:1.4rem;padding:8px 14px">${it.emoji}</div>`).join('') || '<span class="mu">Hammasi joyida!</span>'}
      </div>
    </div>`;
};
UI.ddSel = function(emoji){ this._dd.sel = emoji; this.renderDragDrop(); };
UI.ddPlace = function(i){
  const d = this._dd; if(!d.sel) { Game.toast('Avval elementni tanlang'); return; }
  const target = this.currentGame.session.targets[i];
  const item = this.currentGame.session.items.find(it => it.emoji === d.sel);
  if(!item) return;
  if(item.target === target.key){
    d.placed[i] = item.emoji; d.sel = null;
    this.currentGame.correct++; Adaptive.record(this.state,this.currentGame.sk.id,target.label,true,0);Sound.ok();
    Store.save(this.state);Sync.syncSkill(this.state,this.currentGame.sk.id);
    if(Object.keys(d.placed).length === this.currentGame.session.targets.length){
      setTimeout(()=>this.finishGame(), 700); return;
    }
    this.renderDragDrop();
  } else {
    this.currentGame.wrong++; Sound.bad(); Game.toast('❌ Boshqa joyga');
  }
};

// Map Explorer (qit'a/hudud tanlash)
UI.renderMap = function(){
  const g = this.currentGame;
  if(!this._mp || this._mp.s !== g.start) this._mp = {s:g.start, idx:0};
  const mp = this._mp; const items = g.session.items;
  if(mp.idx >= items.length){ this.finishGame(); return; }
  const q = items[mp.idx];
  const regions = [
    {name:"Osiyo", emoji:"🌏"},
    {name:"Yevropa", emoji:"🌍"},
    {name:"Afrika", emoji:"🌍"},
    {name:"Shimoliy Amerika", emoji:"🌎"},
    {name:"Janubiy Amerika", emoji:"🌎"},
    {name:"Avstraliya", emoji:"🌏"},
    {name:"Antarktida", emoji:"❄️"}
  ];
  document.getElementById('s-game').innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button>
      <div class="pill">🗺 Xarita · Lv ${g.lvl}</div>
      <div class="pill">${mp.idx+1}/${items.length}</div>
    </div>
    <div class="qb"><div class="mu">Qayerda joylashgan?</div><div class="q">${q.q}</div></div>
    <div class="grid g2">
      ${regions.map(r=>`<button class="btn gh" style="padding:14px" onclick="UI.mpAns('${r.name}')">${r.emoji} ${r.name}</button>`).join('')}
    </div>`;
};
UI.mpAns = function(name){
  const mp = this._mp;
  const q = this.currentGame.session.items[mp.idx];
  const ok = name.toLowerCase() === q.a.toLowerCase();
  if(ok){ mp.idx++; this.currentGame.correct++; Adaptive.record(this.state,this.currentGame.sk.id,q.q,true,0);Sound.ok();Store.save(this.state);Sync.syncSkill(this.state,this.currentGame.sk.id); }
  else { this.currentGame.wrong++; Adaptive.record(this.state,this.currentGame.sk.id,q.q,false,0);Store.save(this.state);Sync.syncSkill(this.state,this.currentGame.sk.id);Sound.bad();Game.toast('To‘g‘ri: ' + q.a); return; }
  setTimeout(()=>this.renderMap(), 500);
};

/* ============== 2. startSkill'ni kengaytirish ============== */

const origStartSkill = UI.startSkill.bind(UI);
UI.startSkill = function(skillId){
  const sk = this.findSkill(skillId);
  if(!sk || !this.isUnlocked(sk)) return origStartSkill(skillId);
  const ag = ageById(this.state.user.ageGroup);
  if(ag.limit > 0 && (this.state.user.screenSeconds||0) >= ag.limit*60){
    const p = prompt('Ekran vaqti tugadi. Davom etish uchun ota-ona PIN (1234):');
    if(p !== this.state.user.pin){ Game.toast('PIN noto‘g‘ri'); return; }
  }
  const st = Adaptive.init(this.state, skillId);
  let lvl = 1;
  for(let i=1; i<=sk.levels; i++){ if(!st.levelsDone.includes(i)){ lvl = i; break; } }
  if(lvl > sk.levels) lvl = sk.levels;
  
  let session;
  if(sk.mech === 'speaking'){
    session = { mech:'speaking', words: shuffle(sk.content.words || []) };
  } else if(sk.mech === 'dragdrop'){
    session = { mech:'dragdrop', items: sk.content.items, targets: sk.content.targets };
  } else if(sk.mech === 'map'){
    session = { mech:'map', items: sk.content.items };
  } else {
    return origStartSkill(skillId);
  }
  
  this.currentGame = { sk, ac: this.findAcademy(sk.id), lvl, session, start: Date.now(), correct:0, wrong:0, idx:0 };
  this.renderGame();
  this.show('game');
  this.trackScreenTime(5);
};
UI.findAcademy = function(skillId){
  for(const a of ACADEMIES) for(const sk of a.skills) if(sk.id === skillId) return a;
  return ACADEMIES[0];
};

const origRenderGame = UI.renderGame.bind(UI);
UI.renderGame = function(){
  const m = this.currentGame.session.mech;
  if(m === 'speaking') return this.renderSpeaking();
  if(m === 'dragdrop') return this.renderDragDrop();
  if(m === 'map') return this.renderMap();
  return origRenderGame();
};

// finishGame'da speaking/dragdrop/map uchun total hisoblash
const origFinish = UI.finishGame.bind(UI);
UI.finishGame = function(){
  const g = this.currentGame;
  const m = g.session.mech;
  if(m === 'speaking'){
    const total = g.session.words.length;
    const acc = Math.round(g.correct / total * 100);
    const sk = Adaptive.init(this.state, g.sk.id);
    if(acc >= 80 && !sk.levelsDone.includes(g.lvl)){
      sk.levelsDone.push(g.lvl); Game.addXP(this.state, 50);
    }
    Store.save(this.state); Sync.syncSkill(this.state, g.sk.id); Sync.upsertProfile(this.state);
    this.showSpeakingResult(acc);
    return;
  }
  if(m === 'dragdrop'){
    const total = g.session.targets.length;
    const acc = Math.round(g.correct / total * 100);
    const sk = Adaptive.init(this.state, g.sk.id);
    if(acc >= 80 && !sk.levelsDone.includes(g.lvl)){ sk.levelsDone.push(g.lvl); Game.addXP(this.state, 50); }
    Store.save(this.state); Sync.syncSkill(this.state, g.sk.id); Sync.upsertProfile(this.state);
    this.showSpeakingResult(acc, 'Joylashtirish');
    return;
  }
  if(m === 'map'){
    const total = g.session.items.length;
    const acc = Math.round(g.correct / total * 100);
    const sk = Adaptive.init(this.state, g.sk.id);
    if(acc >= 80 && !sk.levelsDone.includes(g.lvl)){ sk.levelsDone.push(g.lvl); Game.addXP(this.state, 50); }
    Store.save(this.state); Sync.syncSkill(this.state, g.sk.id); Sync.upsertProfile(this.state);
    this.showSpeakingResult(acc, 'Xarita');
    return;
  }
  return origFinish();
};
UI.showSpeakingResult = function(acc, title){
  const g = this.currentGame; const passed = acc >= 80;
  Sound.win();
  document.getElementById('s-res').innerHTML = `
    <div class="card ct" style="max-width:560px;margin:14px auto">
      <div style="font-size:2.4rem">${passed?'🎉':'💪'}</div>
      <h2>${passed?'Ajoyib!':'Yana urinish'}</h2>
      <p class="mu">${g.sk.name} · Lv ${g.lvl}${title?' · '+title:''}</p>
      <div class="row" style="justify-content:center;margin:12px 0"><div class="pill">✅ ${g.correct}</div><div class="pill">❌ ${g.wrong}</div><div class="pill">📊 ${acc}%</div></div>
      <div class="bar"><i style="width:${acc}%"></i></div>
      ${passed?'<p style="color:var(--g);margin-top:6px">+50 XP bonus</p>':''}
      <div class="row" style="justify-content:center;margin-top:14px">
        <button class="btn" onclick="UI.startSkill('${g.sk.id}')">Yana</button>
        <button class="btn gh" onclick="UI.renderAcademy('${g.ac.id}')">Ko‘nikmalar</button>
        <button class="btn gh" onclick="UI.renderDashboard()">Bosh</button>
      </div>
    </div>`;
  this.show('res');
};

/* ============== 3. YANGI SKILLLAR ============== */

function addSkill(academyId, skill){
  const a = ACADEMIES.find(x => x.id === academyId);
  if(a && !a.skills.find(s => s.id === skill.id)) a.skills.push(skill);
}

// Speaking
addSkill('lang', {
  id:'eng.speak', name:'Talaffuz', desc:'Speaking challenge — gapirib mashq',
  ages:['6-8','9-12','13-17','18-25'], levels:2, prereq:['eng.vocab'], mech:'speaking',
  content:{ words:['hello','water','apple','school','friend','book','house','family','teacher','student'] }
});

// Drag & Drop — geometriya/shakllar
addSkill('math', {
  id:'math.shapes', name:'Shakllar', desc:'Shaklni mos joyga joylashtirish',
  ages:['3-5','6-8'], levels:1, prereq:[], mech:'dragdrop',
  content:{
    items:[
      {emoji:'🔴', target:'circle'},
      {emoji:'🔺', target:'triangle'},
      {emoji:'🟦', target:'square'},
      {emoji:'⭐', target:'star'}
    ],
    targets:[
      {key:'circle', label:'Doira'},
      {key:'triangle', label:'Uchburchak'},
      {key:'square', label:'Kvadrat'},
      {key:'star', label:'Yulduz'}
    ]
  }
});

// Drag & Drop — hayvon va uy
addSkill('early', {
  id:'early.homes', name:'Hayvonlar uyi', desc:'Hayvonni yashash joyiga',
  ages:['2-3','3-5'], levels:1, prereq:[], mech:'dragdrop',
  content:{
    items:[
      {emoji:'🐟', target:'water'},
      {emoji:'🐦', target:'sky'},
      {emoji:'🐶', target:'house'},
      {emoji:'🦁', target:'wild'}
    ],
    targets:[
      {key:'water', label:'Suv'},
      {key:'sky', label:'Osmon'},
      {key:'house', label:'Uy'},
      {key:'wild', label:"O'rmon"}
    ]
  }
});

// Map Explorer — qit'alar
addSkill('geo', {
  id:'geo.map', name:'Xarita', desc:"Qit'alarni xaritada topish",
  ages:['6-8','9-12'], levels:1, prereq:['geo.continents'], mech:'map',
  content:{
    items:[
      {q:"Misr qaysi qit'ada?", a:'Afrika'},
      {q:"Xitoy qaysi qit'ada?", a:'Osiyo'},
      {q:"Braziliya qaysi qit'ada?", a:'Janubiy Amerika'},
      {q:"Avstraliya qaysi qit'ada?", a:'Avstraliya'},
      {q:"Fransiya qaysi qit'ada?", a:'Yevropa'}
    ]
  }
});

/* ============== 4. ADMIN CRUD ============== */

UI.renderAdmin = async function(){
  Game.toast('Admin panel xavfsiz server autentifikatsiyasi sozlanmaguncha o‘chirildi.');
  return;
  const allSkills = [];
  ACADEMIES.forEach(a => a.skills.forEach(sk => allSkills.push({...sk, academy:a.name})));
  
  let customContent = [];
  if(sb){
    try{
      const {data} = await sb.from('custom_content').select('*').order('created_at', {ascending:false}).limit(50);
      customContent = data || [];
    }catch(e){}
  }
  
  document.getElementById('s-admin').innerHTML = `
    <button class="btn sm gh" onclick="UI.renderProfile()">← Orqaga</button>
    <h2 style="margin:10px 0">🛠 Admin panel</h2>
    
    <div class="card" style="margin-bottom:10px">
      <h3>➕ Savol qo‘shish</h3>
      <div class="grid" style="margin-top:8px">
        <select class="tx" id="admSk">${allSkills.map(sk=>`<option value="${sk.id}">${sk.academy} — ${sk.name}</option>`).join('')}</select>
        <input class="tx" id="admLv" type="number" value="1" min="1" max="5" placeholder="Level">
        <input class="tx" id="admQ" placeholder="Savol matni">
        <input class="tx" id="admA" placeholder="To‘g‘ri javob">
        <input class="tx" id="admE" placeholder="Izoh (ixtiyoriy)">
        <button class="btn" onclick="UI.admAdd()">Qo‘shish</button>
      </div>
    </div>
    
    <div class="card" style="margin-bottom:10px">
      <h3>📋 Qo‘shilgan savollar (${customContent.length})</h3>
      <div class="grid" style="margin-top:8px">
        ${customContent.length ? customContent.map(c=>`
          <div class="lb" style="flex-direction:column;align-items:stretch;gap:6px">
            <div><b>${c.prompt}</b></div>
            <div class="mu" style="font-size:.78rem">Javob: ${c.answer} · ${c.skill_id} Lv${c.level}</div>
            <div class="row">
              <button class="btn sm gh" onclick="UI.admToggle('${c.id}', ${c.active})">${c.active?'⏸ O‘chirish':'▶ Yoqish'}</button>
              <button class="btn sm dg" onclick="UI.admDel('${c.id}')">🗑 O‘chirish</button>
            </div>
          </div>`).join('') : '<p class="mu">Hali savol yo‘q</p>'}
      </div>
    </div>
    
    <div class="card">
      <h3>📊 Statistika (real-time)</h3>
      <button class="btn sm" onclick="UI.admStats()">Yuklash</button>
      <div id="admStats" style="margin-top:10px"></div>
    </div>`;
  this.show('admin');
};

UI.admAdd = async function(){
  const sk = document.getElementById('admSk').value;
  const lv = Number(document.getElementById('admLv').value) || 1;
  const q = document.getElementById('admQ').value.trim();
  const a = document.getElementById('admA').value.trim();
  const e = document.getElementById('admE').value.trim();
  if(!q || !a){ Game.toast('Savol va javobni kiriting'); return; }
  if(!sb){ Game.toast('Supabase ulanmagan'); return; }
  try{
    const {error} = await sb.from('custom_content').insert({skill_id:sk, level:lv, prompt:q, answer:a, explanation:e, active:true});
    if(error){ Game.toast('Xato: ' + error.message); return; }
    this.state.customContent.push({skill_id:sk, level:lv, prompt:q, answer:a, explanation:e, active:true});
    Store.save(this.state);
    Game.toast('✅ Savol qo‘shildi');
    this.renderAdmin();
  }catch(err){ Game.toast('Ulanish xatosi'); }
};

UI.admToggle = async function(id, current){
  if(!sb) return;
  try{
    await sb.from('custom_content').update({active:!current}).eq('id', id);
    Game.toast(current ? 'O‘chirildi' : 'Yoqildi');
    this.renderAdmin();
  }catch(e){ Game.toast('Xato'); }
};

UI.admDel = async function(id){
  if(!confirm('Savolni o‘chirasizmi?')) return;
  if(!sb) return;
  try{
    await sb.from('custom_content').delete().eq('id', id);
    Game.toast('🗑 O‘chirildi');
    this.renderAdmin();
  }catch(e){ Game.toast('Xato'); }
};

UI.admStats = async function(){
  if(!sb) return;
  document.getElementById('admStats').innerHTML = '<p class="mu">Yuklanmoqda...</p>';
  try{
    const {data: profiles} = await sb.from('profiles').select('id,xp,age_group,role').limit(100);
    const {data: skills} = await sb.from('skill_progress').select('skill_id,mastery');
    const {count: logCount} = await sb.from('activity_log').select('*', {count:'exact', head:true});
    const totalUsers = profiles?.length || 0;
    const totalXP = (profiles || []).reduce((a,b)=>a+(b.xp||0), 0);
    const bySkill = {};
    (skills || []).forEach(s => { bySkill[s.skill_id] = (bySkill[s.skill_id]||0)+1; });
    const topSkills = Object.entries(bySkill).sort((a,b)=>b[1]-a[1]).slice(0,5);
    document.getElementById('admStats').innerHTML = `
      <div class="row"><div class="pill">👥 Foydalanuvchi: ${totalUsers}</div><div class="pill">⭐ Jami XP: ${totalXP}</div><div class="pill">📊 Sessiya: ${logCount||0}</div></div>
      <div class="mu" style="font-size:.75rem;margin-top:8px">Top ko‘nikmalar:</div>
      <div class="grid" style="margin-top:4px">
        ${topSkills.map(([id,c])=>`<div class="lb"><div>${id}</div><div class="tag">${c} foyd.</div></div>`).join('')}
      </div>`;
  }catch(e){ document.getElementById('admStats').innerHTML = '<p class="mu">Xato</p>'; }
};

/* ============== 5. GURUH / DO'STLAR REYTINGI ============== */

UI.renderGroups = async function(){
  const s = this.state;
  let myGroups = [];
  if(sb){
    try{
      const {data} = await sb.from('group_members').select('group_id,user_name,xp').eq('user_id', s.activeId);
      if(data && data.length){
        const gids = data.map(d=>d.group_id);
        const {data: gs} = await sb.from('groups').select('*').in('id', gids);
        myGroups = gs || [];
      }
    }catch(e){}
  }
  document.getElementById('s-lb').innerHTML = `
    <h2 style="margin-bottom:10px">👥 Guruh va do‘stlar</h2>
    <div class="card" style="margin-bottom:10px">
      <h3>Guruh yaratish</h3>
      <input class="tx" id="grpName" placeholder="Guruh nomi (masalan: 5-A sinf)" style="margin-top:8px">
      <button class="btn" style="margin-top:8px" onclick="UI.grpCreate()">➕ Yaratish</button>
    </div>
    <div class="card" style="margin-bottom:10px">
      <h3>Kod bilan qo‘shilish</h3>
      <input class="tx" id="grpCode" placeholder="Guruh kodi" style="margin-top:8px">
      <button class="btn" style="margin-top:8px" onclick="UI.grpJoin()">🚪 Qo‘shilish</button>
    </div>
    <div class="card">
      <h3>Mening guruhlarim (${myGroups.length})</h3>
      <div class="grid" style="margin-top:8px">
        ${myGroups.length ? myGroups.map(g=>`
          <div class="lb" style="flex-direction:column;align-items:stretch">
            <div><b>${g.name}</b> · <span class="tag">${g.code}</span></div>
            <button class="btn sm" style="margin-top:6px" onclick="UI.grpShow('${g.id}','${g.name}')">Reytingni ko‘rish</button>
          </div>`).join('') : '<p class="mu">Hali guruh yo‘q</p>'}
      </div>
    </div>`;
  this.show('lb');
};

UI.grpCreate = async function(){
  const name = document.getElementById('grpName').value.trim();
  if(!name || !sb){ Game.toast('Nom kiriting'); return; }
  const code = Math.random().toString(36).slice(2,8).toUpperCase();
  try{
    const {data, error} = await sb.from('groups').insert({name, code, owner_id:this.state.activeId}).select().single();
    if(error){ Game.toast('Xato: '+error.message); return; }
    await sb.from('group_members').insert({group_id:data.id, user_id:this.state.activeId, user_name:this.state.user.name, xp:this.state.user.xp});
    Game.toast('✅ Guruh yaratildi. Kod: '+code);
    this.renderGroups();
  }catch(e){ Game.toast('Xato'); }
};

UI.grpJoin = async function(){
  const code = document.getElementById('grpCode').value.trim().toUpperCase();
  if(!code || !sb){ Game.toast('Kod kiriting'); return; }
  try{
    const {data: g, error} = await sb.from('groups').select('*').eq('code', code).maybeSingle();
    if(error || !g){ Game.toast('Bunday kod topilmadi'); return; }
    await sb.from('group_members').upsert({
      group_id: g.id, user_id: this.state.activeId,
      user_name: this.state.user.name, xp: this.state.user.xp
    });
    Game.toast('✅ Qo‘shildingiz: '+g.name);
    this.renderGroups();
  }catch(e){ Game.toast('Xato'); }
};

UI.grpShow = async function(gid, name){
  if(!sb) return;
  try{
    const {data} = await sb.from('group_members').select('*').eq('group_id', gid).order('xp', {ascending:false});
    document.getElementById('s-lb').innerHTML = `
      <button class="btn sm gh" onclick="UI.renderGroups()">← Guruhlar</button>
      <h2 style="margin:10px 0">👥 ${name}</h2>
      <div class="grid">
        ${(data||[]).map((u,i)=>`<div class="lb ${u.user_id===this.state.activeId?'me':''}"><div><b>#${i+1}</b> · ${u.user_name}</div><div class="tag">${u.xp} XP</div></div>`).join('')}
      </div>`;
    this.show('lb');
  }catch(e){ Game.toast('Xato'); }
};

console.log('MaxX Edu ext.js loaded: speaking, dragdrop, map, admin CRUD, groups');
})();
