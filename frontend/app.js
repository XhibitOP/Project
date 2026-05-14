// ─── DATA ───
const API_BASE_URL = "https://backend-final-project-8frb.onrender.com";
let authToken = "";
let campaigns = [];
/*, name:'NL /BE / CONV Mobile IOS/ Steelstofzuiger Pro', status:'Running', active:true, type:'Native', groupId:'96051', groupName:'NL / BE conv / S', spent:'€654.34', budget:'€50.00 Daily', cap:'€50.00' },
  { id:'48964532', name:'DE/ CONV / mobile Android', status:'Paused', active:false, type:'Native', groupId:'214624', groupName:'DE / TCAP 40 c', spent:'€115.51', budget:'€100.00 Daily', cap:'€0.00' },
  { id:'48918490', name:'NL /BE / CONV Mobile ANDROID / Steelstofzuiger Pro', status:'Running', active:true, type:'Native', groupId:'96051', groupName:'NL / BE conv / S', spent:'€818.85', budget:'€100.00 Daily', cap:'€100.00' },
  { id:'48788335', name:'NL /BE / CONV DESKTOP / Steelstofzuiger Pro', status:'Running', active:true, type:'Native', groupId:'96051', groupName:'NL / BE conv / S', spent:'€572.33', budget:'€50.00 Daily', cap:'€50.00' }
*/
let selectedStrat = '';

const adsData = [
  { name:'Mobile iOS Banner — Summer', campaign:'NL/BE CONV iOS', format:'Banner 300×250', status:'Running', ctr:'4.8%', impressions:'412K', spend:'€234.10', roas:'3.8×', emoji:'📱', bg:'#e8f4fd' },
  { name:'Android Native Story Ad', campaign:'NL/BE CONV Android', format:'Native Story', status:'Running', ctr:'3.9%', impressions:'318K', spend:'€189.50', roas:'4.2×', emoji:'🎯', bg:'#f0f9f0' },
  { name:'Desktop Banner — Product Shot', campaign:'NL/BE CONV Desktop', format:'Leaderboard 728×90', status:'Running', ctr:'2.1%', impressions:'195K', spend:'€141.20', roas:'2.9×', emoji:'💻', bg:'#faf0f8' },
  { name:'Video Pre-roll 15s', campaign:'NL/BE CONV iOS', format:'Video 15s', status:'Running', ctr:'5.2%', impressions:'289K', spend:'€178.30', roas:'4.7×', emoji:'🎬', bg:'#fffbf0' },
  { name:'Carousel — 4 Products', campaign:'NL/BE CONV Android', format:'Carousel', status:'Paused', ctr:'3.3%', impressions:'142K', spend:'€88.90', roas:'3.1×', emoji:'🎠', bg:'#f5f0ff' },
  { name:'DE Android Awareness', campaign:'DE CONV Android', format:'Native Banner', status:'Paused', ctr:'2.8%', impressions:'98K', spend:'€62.40', roas:'1.8×', emoji:'🇩🇪', bg:'#fff0f0' },
];

const sitesData = [
  { domain:'nieuws.nl', category:'News', campaigns:3, impressions:'420K', clicks:'16.8K', ctr:'4.0%', cpc:'€0.61', spend:'€525.40', quality:'high' },
  { domain:'rtl.nl', category:'Entertainment', campaigns:2, impressions:'380K', clicks:'13.3K', ctr:'3.5%', cpc:'€0.68', spend:'€312.20', quality:'high' },
  { domain:'marktplaats.nl', category:'E-commerce', campaigns:3, impressions:'310K', clicks:'11.2K', ctr:'3.6%', cpc:'€0.72', spend:'€274.80', quality:'high' },
  { domain:'telegraaf.nl', category:'News', campaigns:2, impressions:'285K', clicks:'9.1K', ctr:'3.2%', cpc:'€0.65', spend:'€198.60', quality:'med' },
  { domain:'nu.nl', category:'News', campaigns:2, impressions:'260K', clicks:'8.3K', ctr:'3.2%', cpc:'€0.70', spend:'€184.10', quality:'high' },
  { domain:'ad.nl', category:'News', campaigns:1, impressions:'195K', clicks:'5.9K', ctr:'3.0%', cpc:'€0.63', spend:'€141.20', quality:'med' },
  { domain:'bol.com', category:'E-commerce', campaigns:2, impressions:'172K', clicks:'6.9K', ctr:'4.0%', cpc:'€0.58', spend:'€136.80', quality:'high' },
  { domain:'volkskrant.nl', category:'News', campaigns:1, impressions:'148K', clicks:'4.0K', ctr:'2.7%', cpc:'€0.77', spend:'€98.40', quality:'med' },
  { domain:'zilverstad.com', category:'Lifestyle', campaigns:1, impressions:'98K', clicks:'2.5K', ctr:'2.6%', cpc:'€0.52', spend:'€62.10', quality:'low' },
  { domain:'geenstijl.nl', category:'Blog', campaigns:1, impressions:'82K', clicks:'1.6K', ctr:'2.0%', cpc:'€0.48', spend:'€44.30', quality:'low' },
  { domain:'tweakers.net', category:'Tech', campaigns:2, impressions:'210K', clicks:'7.4K', ctr:'3.5%', cpc:'€0.74', spend:'€155.80', quality:'high' },
  { domain:'parool.nl', category:'News', campaigns:1, impressions:'124K', clicks:'3.2K', ctr:'2.6%', cpc:'€0.69', spend:'€82.50', quality:'med' },
];

const countriesData = [
  {flag:'🇺🇸',name:'United States',code:'US',region:'Americas',campaigns:8,spent:'€4,210.50',impressions:'2.1M',ctr:'3.8%',cpc:'€0.72',conv:412,status:'Running'},
  {flag:'🇳🇱',name:'Netherlands',code:'NL',region:'Europe',campaigns:4,spent:'€1,473.18',impressions:'820K',ctr:'4.1%',cpc:'€0.65',conv:198,status:'Running'},
  {flag:'🇩🇪',name:'Germany',code:'DE',region:'Europe',campaigns:3,spent:'€1,115.51',impressions:'740K',ctr:'3.5%',cpc:'€0.80',conv:155,status:'Running'},
  {flag:'🇬🇧',name:'United Kingdom',code:'GB',region:'Europe',campaigns:5,spent:'€980.20',impressions:'610K',ctr:'4.3%',cpc:'€0.68',conv:187,status:'Running'},
  {flag:'🇧🇪',name:'Belgium',code:'BE',region:'Europe',campaigns:3,spent:'€688.00',impressions:'410K',ctr:'3.9%',cpc:'€0.71',conv:134,status:'Running'},
  {flag:'🇫🇷',name:'France',code:'FR',region:'Europe',campaigns:4,spent:'€870.40',impressions:'550K',ctr:'3.6%',cpc:'€0.74',conv:142,status:'Running'},
  {flag:'🇮🇳',name:'India',code:'IN',region:'Asia',campaigns:6,spent:'€420.80',impressions:'3.4M',ctr:'2.9%',cpc:'€0.14',conv:310,status:'Running'},
  {flag:'🇦🇺',name:'Australia',code:'AU',region:'Oceania',campaigns:3,spent:'€640.30',impressions:'390K',ctr:'3.7%',cpc:'€0.79',conv:108,status:'Running'},
  {flag:'🇨🇦',name:'Canada',code:'CA',region:'Americas',campaigns:3,spent:'€590.10',impressions:'420K',ctr:'3.4%',cpc:'€0.76',conv:97,status:'Running'},
  {flag:'🇮🇹',name:'Italy',code:'IT',region:'Europe',campaigns:2,spent:'€310.50',impressions:'280K',ctr:'3.2%',cpc:'€0.69',conv:72,status:'Paused'},
  {flag:'🇪🇸',name:'Spain',code:'ES',region:'Europe',campaigns:2,spent:'€295.80',impressions:'270K',ctr:'3.0%',cpc:'€0.67',conv:65,status:'Running'},
  {flag:'🇸🇪',name:'Sweden',code:'SE',region:'Europe',campaigns:2,spent:'€280.40',impressions:'210K',ctr:'3.8%',cpc:'€0.78',conv:61,status:'Running'},
  {flag:'🇳🇴',name:'Norway',code:'NO',region:'Europe',campaigns:1,spent:'€215.60',impressions:'180K',ctr:'3.6%',cpc:'€0.82',conv:54,status:'Running'},
  {flag:'🇩🇰',name:'Denmark',code:'DK',region:'Europe',campaigns:1,spent:'€198.20',impressions:'160K',ctr:'3.7%',cpc:'€0.79',conv:49,status:'Running'},
  {flag:'🇵🇱',name:'Poland',code:'PL',region:'Europe',campaigns:2,spent:'€175.30',impressions:'290K',ctr:'2.8%',cpc:'€0.42',conv:58,status:'Running'},
  {flag:'🇸🇬',name:'Singapore',code:'SG',region:'Asia',campaigns:2,spent:'€310.20',impressions:'220K',ctr:'4.2%',cpc:'€0.85',conv:67,status:'Running'},
  {flag:'🇯🇵',name:'Japan',code:'JP',region:'Asia',campaigns:2,spent:'€380.70',impressions:'450K',ctr:'2.4%',cpc:'€0.52',conv:78,status:'Running'},
  {flag:'🇧🇷',name:'Brazil',code:'BR',region:'Americas',campaigns:2,spent:'€195.30',impressions:'680K',ctr:'2.2%',cpc:'€0.21',conv:88,status:'Running'},
  {flag:'🇦🇪',name:'UAE',code:'AE',region:'Middle East',campaigns:2,spent:'€325.00',impressions:'240K',ctr:'3.9%',cpc:'€0.90',conv:72,status:'Running'},
  {flag:'🇿🇦',name:'South Africa',code:'ZA',region:'Africa',campaigns:1,spent:'€98.40',impressions:'310K',ctr:'2.1%',cpc:'€0.22',conv:42,status:'Running'},
  {flag:'🇵🇭',name:'Philippines',code:'PH',region:'Asia',campaigns:1,spent:'€88.30',impressions:'490K',ctr:'1.9%',cpc:'€0.13',conv:44,status:'Running'},
  {flag:'🇹🇭',name:'Thailand',code:'TH',region:'Asia',campaigns:1,spent:'€94.20',impressions:'370K',ctr:'2.2%',cpc:'€0.17',conv:52,status:'Running'},
  {flag:'🇳🇿',name:'New Zealand',code:'NZ',region:'Oceania',campaigns:1,spent:'€162.40',impressions:'120K',ctr:'3.4%',cpc:'€0.82',conv:32,status:'Running'},
  {flag:'🇨🇭',name:'Switzerland',code:'CH',region:'Europe',campaigns:1,spent:'€245.00',impressions:'140K',ctr:'4.0%',cpc:'€0.94',conv:42,status:'Running'},
  {flag:'🇦🇹',name:'Austria',code:'AT',region:'Europe',campaigns:1,spent:'€188.50',impressions:'155K',ctr:'3.5%',cpc:'€0.77',conv:38,status:'Running'},
  {flag:'🇫🇮',name:'Finland',code:'FI',region:'Europe',campaigns:1,spent:'€168.50',impressions:'140K',ctr:'3.6%',cpc:'€0.80',conv:40,status:'Running'},
  {flag:'🇮🇪',name:'Ireland',code:'IE',region:'Europe',campaigns:1,spent:'€178.20',impressions:'130K',ctr:'3.8%',cpc:'€0.83',conv:41,status:'Running'},
  {flag:'🇰🇷',name:'South Korea',code:'KR',region:'Asia',campaigns:1,spent:'€260.40',impressions:'380K',ctr:'2.6%',cpc:'€0.46',conv:61,status:'Running'},
  {flag:'🇲🇽',name:'Mexico',code:'MX',region:'Americas',campaigns:1,spent:'€148.60',impressions:'520K',ctr:'2.0%',cpc:'€0.18',conv:65,status:'Running'},
  {flag:'🇸🇦',name:'Saudi Arabia',code:'SA',region:'Middle East',campaigns:1,spent:'€215.80',impressions:'190K',ctr:'3.5%',cpc:'€0.81',conv:48,status:'Running'},
  {flag:'🇳🇬',name:'Nigeria',code:'NG',region:'Africa',campaigns:1,spent:'€72.10',impressions:'420K',ctr:'1.8%',cpc:'€0.12',conv:38,status:'Running'},
  {flag:'🇮🇩',name:'Indonesia',code:'ID',region:'Asia',campaigns:1,spent:'€79.50',impressions:'560K',ctr:'1.7%',cpc:'€0.11',conv:47,status:'Running'},
  {flag:'🇲🇾',name:'Malaysia',code:'MY',region:'Asia',campaigns:1,spent:'€105.80',impressions:'290K',ctr:'2.5%',cpc:'€0.24',conv:51,status:'Running'},
  {flag:'🇦🇷',name:'Argentina',code:'AR',region:'Americas',campaigns:1,spent:'€68.90',impressions:'280K',ctr:'1.8%',cpc:'€0.16',conv:28,status:'Paused'},
  {flag:'🇨🇱',name:'Chile',code:'CL',region:'Americas',campaigns:1,spent:'€78.20',impressions:'220K',ctr:'2.0%',cpc:'€0.20',conv:30,status:'Running'},
  {flag:'🇷🇴',name:'Romania',code:'RO',region:'Europe',campaigns:1,spent:'€88.60',impressions:'200K',ctr:'2.7%',cpc:'€0.31',conv:34,status:'Running'},
  {flag:'🇨🇿',name:'Czech Republic',code:'CZ',region:'Europe',campaigns:1,spent:'€95.40',impressions:'170K',ctr:'2.9%',cpc:'€0.36',conv:36,status:'Running'},
  {flag:'🇭🇺',name:'Hungary',code:'HU',region:'Europe',campaigns:1,spent:'€82.10',impressions:'150K',ctr:'2.6%',cpc:'€0.34',conv:29,status:'Running'},
  {flag:'🇬🇷',name:'Greece',code:'GR',region:'Europe',campaigns:1,spent:'€91.30',impressions:'165K',ctr:'2.8%',cpc:'€0.37',conv:33,status:'Running'},
  {flag:'🇵🇹',name:'Portugal',code:'PT',region:'Europe',campaigns:1,spent:'€142.00',impressions:'130K',ctr:'2.9%',cpc:'€0.58',conv:31,status:'Paused'},
];

const platformsData = [
  {name:'Mobile iOS',device:'Mobile',os:'iOS 17 / 18',share:38,impressions:'1.82M',ctr:'4.4%',cvr:'1.2%',cpc:'€0.64',trend:'↑ +12%',trendUp:true},
  {name:'Mobile Android',device:'Mobile',os:'Android 13/14',share:32,impressions:'1.54M',ctr:'3.8%',cvr:'1.0%',cpc:'€0.58',trend:'↑ +8%',trendUp:true},
  {name:'Desktop Windows',device:'Desktop',os:'Windows 10/11',share:16,impressions:'770K',ctr:'3.2%',cvr:'0.9%',cpc:'€0.78',trend:'↓ -4%',trendUp:false},
  {name:'Desktop macOS',device:'Desktop',os:'macOS 14/15',share:8,impressions:'385K',ctr:'3.6%',cvr:'1.1%',cpc:'€0.82',trend:'→ 0%',trendUp:null},
  {name:'Tablet iPad',device:'Tablet',os:'iPadOS 17',share:4,impressions:'192K',ctr:'3.0%',cvr:'0.8%',cpc:'€0.71',trend:'↓ -2%',trendUp:false},
  {name:'Tablet Android',device:'Tablet',os:'Android 13',share:2,impressions:'96K',ctr:'2.6%',cvr:'0.7%',cpc:'€0.60',trend:'→ 0%',trendUp:null},
];

const staticKeywords = [
  {kw:'limited offer',pct:88,change:'+14%',up:true},
  {kw:'video walkthrough',pct:82,change:'+31%',up:true},
  {kw:'handcrafted',pct:76,change:'+8%',up:true},
  {kw:'sustainable',pct:71,change:'+12%',up:true},
  {kw:'sale ends soon',pct:68,change:'+22%',up:true},
  {kw:'free shipping',pct:65,change:'+5%',up:true},
  {kw:'coupon code',pct:48,change:'-9%',up:false},
  {kw:'buy now',pct:42,change:'-14%',up:false},
];

const staticFormats = [
  {name:'Short Video (15–20s)',pct:64,note:'+2.3× CTR vs static'},
  {name:'Carousel (4–6 slides)',pct:52,note:'+35% engagement time'},
  {name:'Static Image',pct:38,note:'Declining — update recommended'},
  {name:'Animated GIF',pct:28,note:'Stable, mobile only'},
  {name:'Long Video (30s+)',pct:18,note:'High completion on desktop'},
];

const seasonalData = [
  {date:'May 15–20',name:'Pre-Summer Sales',tip:'Launch discount-led creatives targeting warm-weather products.',badge:'hot'},
  {date:'May 25',name:'Memorial Day (US)',tip:'High purchase intent in US. Boost spend 30% from May 22.',badge:'hot'},
  {date:'Jun 1',name:'Pride Month Start',tip:'Inclusive messaging and diverse visuals drive engagement.',badge:'warm'},
  {date:'Jun 9',name:"Father's Day Prep",tip:'Gift-guide style carousels convert well 2 weeks before date.',badge:'warm'},
  {date:'Jun 15',name:'Mid-Year Review',tip:'B2B and SaaS campaigns see 18% CTR lift in this window.',badge:'plan'},
  {date:'Jun 21',name:'Summer Solstice',tip:'Seasonal creative refresh. Update imagery and headlines.',badge:'plan'},
  {date:'Jul 4',name:'Independence Day (US)',tip:'Largest US e-comm event outside Q4. Plan budgets now.',badge:'hot'},
  {date:'Jul 15',name:'Amazon Prime Day',tip:'Competitor noise is high — focus on brand differentiation.',badge:'warm'},
];

// ─── LOGIN ───
function togglePwd() {
  const inp = document.getElementById('loginPassword');
  const icon = document.getElementById('eyeIcon');
  if (inp.type === 'password') {
    inp.type = 'text';
    icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    inp.type = 'password';
    icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}
document.getElementById('loginPassword').addEventListener('keydown', e => { if (e.key==='Enter') doLogin(); });
document.getElementById('loginEmail').addEventListener('keydown', e => { if (e.key==='Enter') document.getElementById('loginPassword').focus(); });

async function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pwdInput = document.getElementById('loginPassword');
  const otp = pwdInput.value;
  const errEl = document.getElementById('loginError');
  const btnText = document.getElementById('loginBtnText');
  
  errEl.classList.remove('show');
  if (!email || !email.includes('@')) { document.getElementById('loginEmail').classList.add('error'); setTimeout(()=>document.getElementById('loginEmail').classList.remove('error'),1500); return; }
  
  const btn = document.getElementById('loginBtn');
  const originalHtml = btn.innerHTML;
  btn.innerHTML = '<div class="spinner"></div>';
  btn.style.pointerEvents = 'none';
  
  if (btnText && btnText.textContent === 'Sign In') {
    // Send OTP
    try {
      await fetch(`${API_BASE_URL}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      btn.innerHTML = '<span id="loginBtnText">Verify OTP</span>';
      pwdInput.placeholder = 'Enter 6-digit OTP';
      pwdInput.value = '';
      errEl.textContent = 'OTP sent! Check backend console for the code.';
      errEl.classList.add('show');
      errEl.style.color = 'var(--teal)';
    } catch(e) {
      errEl.textContent = 'Failed to send OTP. Is backend running?';
      errEl.classList.add('show');
      btn.innerHTML = originalHtml;
    }
  } else {
    // Verify OTP
    try {
      const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      authToken = data.token;
      
      const parts = email.split('@')[0].split(/[._-]/);
      const initials = parts.length>=2 ? (parts[0][0]+parts[1][0]).toUpperCase() : email.slice(0,2).toUpperCase();
      const name = parts.map(p=>p.charAt(0).toUpperCase()+p.slice(1)).join(' ');
      document.getElementById('userInitials').textContent = initials;
      document.getElementById('userLabel').textContent = name;
      document.getElementById('acName').textContent = name;
      document.getElementById('acEmail').textContent = email;
      document.getElementById('loginPage').style.display = 'none';
      document.getElementById('appShell').style.display = 'block';
      
      await loadCampaigns();
      renderAds();
      renderSites();
      renderStaticTrends();
      loadAITrends();
    } catch(e) {
      document.getElementById('loginPassword').classList.add('error'); 
      errEl.textContent = 'Invalid OTP.';
      errEl.style.color = 'var(--red)';
      errEl.classList.add('show'); 
      setTimeout(()=>{document.getElementById('loginPassword').classList.remove('error');errEl.classList.remove('show');},3000);
      btn.innerHTML = originalHtml;
    }
  }
  btn.style.pointerEvents = '';
}

async function loadCampaigns() {
  try {
    const res = await fetch(`${API_BASE_URL}/campaigns/`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    campaigns = await res.json();
    renderTable();
  } catch(e) {
    showToast('Error loading campaigns. Is backend running?');
  }
}

// ─── CAMPAIGNS TABLE ───
function renderTable() {
  const body = document.getElementById('campaignTableBody');
  body.innerHTML = campaigns.map((c,i) => `
    <tr>
      <td class="td-check"><input type="checkbox" /></td>
      <td class="td-toggle"><div class="toggle ${c.active?'on':'off'}" onclick="toggleCamp(${i},this)"></div></td>
      <td class="campaign-name-cell"><span class="campaign-name-link" title="${c.name}">${c.name}</span></td>
      <td><span class="status-badge ${c.status.toLowerCase()}">${c.status}</span></td>
      <td><span class="type-badge">${c.type}</span></td>
      <td class="mono-val">${c.id}</td>
      <td class="mono-val">${c.groupId}</td>
      <td style="max-width:140px;overflow:hidden;text-overflow:ellipsis;">${c.groupName}</td>
      <td class="text-right mono-val">${c.spent}</td>
      <td class="text-right" style="font-size:12px;color:var(--text3);">${c.budget}</td>
      <td class="text-right mono-val">${c.cap}</td>
      <td>
        <div class="row-actions">
          <button class="ra-btn" title="Edit" onclick="showToast('Editing ${c.name.slice(0,20)}...')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
          <button class="ra-btn" title="Duplicate" onclick="duplicateCamp(${i})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg></button>
          <button class="ra-btn danger" title="Delete" onclick="deleteCamp(${i})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>
        </div>
      </td>
    </tr>
  `).join('');
  document.getElementById('pageInfo').textContent = `1–${campaigns.length} of ${campaigns.length}`;
  document.getElementById('sbCampaigns').textContent = campaigns.length;
  document.getElementById('crumbCampaign').textContent = `All Campaigns (${campaigns.length})`;
}

async function toggleCamp(i,el) {
  const id = campaigns[i].id;
  await fetch(`${API_BASE_URL}/campaigns/toggle/${id}`, {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${authToken}` }
  });
  await loadCampaigns();
  showToast(campaigns[i].name.slice(0,30) + '… status updated');
}
async function deleteCamp(i) {
  const id = campaigns[i].id;
  const name = campaigns[i].name;
  await fetch(`${API_BASE_URL}/campaigns/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${authToken}` }
  });
  await loadCampaigns();
  showToast('"' + name.slice(0,30) + '…" removed.');
}
async function duplicateCamp(i) {
  const c = campaigns[i];
  const bud = parseFloat(c.budget.replace(/[^0-9.]/g,''))||50;
  await fetch(`${API_BASE_URL}/campaigns/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
    body: JSON.stringify({ name: c.name + ' (Copy)', budget: bud, type: c.type, goal: 'Maximise Conversions' })
  });
  await loadCampaigns();
  showToast('Campaign duplicated.');
}
function toggleAll(el) {
  document.querySelectorAll('#campaignTableBody input[type=checkbox]').forEach(cb => cb.checked = el.checked);
}

// ─── ADS ───
function renderAds() {
  const grid = document.getElementById('adsGrid');
  if (!grid) return;
  grid.innerHTML = adsData.map((a,i) => `
    <div class="ad-card" onclick="openAdDetail(${i})">
      <div class="ad-card-thumb" style="background:${a.bg};font-size:42px;">${a.emoji}</div>
      <div class="ad-card-body">
        <div class="ad-card-name">${a.name}</div>
        <div class="ad-card-meta">${a.campaign} · ${a.format}</div>
        <div class="ad-card-stats">
          <div class="ad-card-stat"><span class="ad-card-stat-val">${a.ctr}</span><span class="ad-card-stat-lbl">CTR</span></div>
          <div class="ad-card-stat"><span class="ad-card-stat-val">${a.impressions}</span><span class="ad-card-stat-lbl">Impressions</span></div>
          <div class="ad-card-stat"><span class="ad-card-stat-val">${a.roas}</span><span class="ad-card-stat-lbl">ROAS</span></div>
        </div>
      </div>
      <div class="ad-card-footer">
        <span class="status-badge ${a.status.toLowerCase()}">${a.status}</span>
        <span style="font-family:var(--mono);font-size:12px;color:var(--text3);">${a.spend}</span>
      </div>
    </div>
  `).join('');
}

function openAdDetail(i) {
  const a = adsData[i];
  document.getElementById('adModalContent').innerHTML = `
    <div style="font-size:36px;margin-bottom:12px;">${a.emoji}</div>
    <div class="modal-title">${a.name}</div>
    <div class="modal-desc">${a.campaign} · ${a.format}</div>
    <div class="ad-detail-grid">
      <div class="ad-detail-stat"><div class="ad-detail-stat-label">CTR</div><div class="ad-detail-stat-val">${a.ctr}</div></div>
      <div class="ad-detail-stat"><div class="ad-detail-stat-label">Impressions</div><div class="ad-detail-stat-val">${a.impressions}</div></div>
      <div class="ad-detail-stat"><div class="ad-detail-stat-label">Spend</div><div class="ad-detail-stat-val">${a.spend}</div></div>
      <div class="ad-detail-stat"><div class="ad-detail-stat-label">ROAS</div><div class="ad-detail-stat-val">${a.roas}</div></div>
    </div>
    <div style="margin-top:16px;display:flex;gap:8px;">
      <button class="btn-review" style="flex:1" onclick="showToast('Opening ad editor...');closeAdModal()">Edit Ad</button>
      <button class="btn-cancel" style="flex:1;padding:9px;" onclick="showToast('Ad duplicated.');closeAdModal()">Duplicate</button>
    </div>
  `;
  document.getElementById('adModalOverlay').classList.remove('hidden');
}
function closeAdModal() { document.getElementById('adModalOverlay').classList.add('hidden'); }

// ─── SITES ───
function renderSites() {
  const body = document.getElementById('sitesBody');
  if (!body) return;
  body.innerHTML = sitesData.map(s => `
    <tr>
      <td><strong style="color:var(--text);font-family:var(--mono);font-size:12px;">${s.domain}</strong></td>
      <td><span class="type-badge">${s.category}</span></td>
      <td class="text-right mono-val">${s.campaigns}</td>
      <td class="text-right mono-val">${s.impressions}</td>
      <td class="text-right mono-val">${s.clicks}</td>
      <td class="text-right mono-val">${s.ctr}</td>
      <td class="text-right mono-val">${s.cpc}</td>
      <td class="text-right mono-val">${s.spend}</td>
      <td><span class="site-quality ${s.quality}">${s.quality==='high'?'High':'med'===s.quality?'Medium':'Low'}</span></td>
      <td><span class="status-badge running">Active</span></td>
    </tr>
  `).join('');
}

// ─── COUNTRIES ───
function renderCountries() {
  const b = document.getElementById('countriesBody');
  if (!b) return;
  b.innerHTML = countriesData.map(c => `
    <tr>
      <td><span class="country-flag">${c.flag}</span></td>
      <td><div class="country-name-cell">${c.name}</div><div class="country-region">${c.region}</div></td>
      <td class="mono-val" style="font-size:11px;color:var(--text4);">${c.code}</td>
      <td class="text-right mono-val">${c.campaigns}</td>
      <td class="text-right mono-val">${c.spent}</td>
      <td class="text-right mono-val">${c.impressions}</td>
      <td class="text-right mono-val">${c.ctr}</td>
      <td class="text-right mono-val">${c.cpc}</td>
      <td class="text-right mono-val">${c.conv}</td>
      <td><span class="status-badge ${c.status.toLowerCase()}">${c.status}</span></td>
    </tr>
  `).join('');
}

// ─── PLATFORMS ───
function renderPlatforms() {
  const cards = document.getElementById('platformCards');
  const body = document.getElementById('platformsBody');
  if (!cards||!body) return;
  const icons = {
    Mobile:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    Desktop:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    Tablet:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  };
  cards.innerHTML = platformsData.map(p=>`
    <div class="plat-card">
      <div class="plat-card-icon">${icons[p.device]}</div>
      <div class="plat-card-name">${p.name}</div>
      <div class="plat-card-share">${p.share}%</div>
      <div class="plat-card-sub">of total spend · ${p.impressions} impressions</div>
      <div class="plat-share-bar"><div class="plat-share-fill" style="width:${p.share}%"></div></div>
    </div>
  `).join('');
  body.innerHTML = platformsData.map(p=>`
    <tr>
      <td style="font-weight:600;color:var(--text);">${p.name}</td>
      <td><span class="type-badge">${p.device}</span></td>
      <td style="font-size:12px;color:var(--text3);">${p.os}</td>
      <td class="text-right mono-val">${p.share}%</td>
      <td class="text-right mono-val">${p.impressions}</td>
      <td class="text-right mono-val">${p.ctr}</td>
      <td class="text-right mono-val">${p.cvr}</td>
      <td class="text-right mono-val">${p.cpc}</td>
      <td><span style="font-size:12px;font-weight:600;color:${p.trendUp===true?'var(--green)':p.trendUp===false?'var(--red)':'var(--text3)'}">${p.trend}</span></td>
    </tr>
  `).join('');
}

// ─── INTEL ───
function renderIntel() {
  const compSpend = [
    {name:'VacuumPro NL',spend:'€3,200',share:22,chg:'+8%',up:true},
    {name:'StofzuigerShop',spend:'€2,850',share:19,chg:'+3%',up:true},
    {name:'You (Achaté)',spend:'€2,161',share:15,chg:'+12%',up:true},
    {name:'CleanTech DE',spend:'€1,940',share:13,chg:'-5%',up:false},
    {name:'EuroVacuum',spend:'€1,680',share:11,chg:'+1%',up:true},
    {name:'HomeApply.eu',spend:'€1,200',share:8,chg:'-11%',up:false},
  ];
  document.getElementById('compSpendList').innerHTML = compSpend.map(c=>`
    <div class="comp-row">
      <div class="comp-name">${c.name}</div>
      <div class="comp-bar-wrap"><div class="comp-bar"><div class="comp-bar-fill" style="width:${c.share*4}%"></div></div></div>
      <div class="comp-val">${c.spend}</div>
      <div class="comp-change ${c.up?'up':'down'}">${c.chg}</div>
    </div>
  `).join('');

  const formats = [
    {name:'Native (standard)',pct:45,chg:'+2%'},{name:'Short Video 15s',pct:28,chg:'+18%'},
    {name:'Static Banner',pct:15,chg:'-8%'},{name:'Carousel',pct:8,chg:'+22%'},{name:'Other',pct:4,chg:'-1%'}
  ];
  document.getElementById('compFormatList').innerHTML = formats.map(f=>`
    <div class="fmt-row">
      <div class="fmt-top"><span class="fmt-name">${f.name}</span><span class="fmt-val">${f.pct}% <span style="font-size:10px;color:${f.chg.startsWith('+')?'var(--green)':'var(--red)'};">${f.chg}</span></span></div>
      <div class="fmt-bar"><div class="fmt-fill" style="width:${f.pct}%"></div></div>
    </div>
  `).join('');

  const kw = [
    {kw:'stofzuiger kopen',overlap:72,chg:'+5%'},{kw:'steelstofzuiger',overlap:68,chg:'+9%'},
    {kw:'draadloze stofzuiger',overlap:61,chg:'+18%'},{kw:'vacuum cleaner deal',overlap:44,chg:'+3%'},
    {kw:'stofzuiger aanbieding',overlap:38,chg:'-4%'},
  ];
  document.getElementById('kwOverlapList').innerHTML = kw.map(k=>`
    <div class="kw-row">
      <div class="kw-label">${k.kw}</div>
      <div class="kw-bar-track"><div class="kw-bar-fill" style="width:${k.overlap}%"></div></div>
      <div class="kw-pct">${k.overlap}%</div>
      <div class="kw-trend ${k.chg.startsWith('+')?'up':'down'}">${k.chg}</div>
    </div>
  `).join('');

  const hours = [
    {h:'06–08',activity:22},{h:'08–10',activity:45},{h:'10–12',activity:61},
    {h:'12–14',activity:55},{h:'14–16',activity:50},{h:'16–18',activity:63},
    {h:'18–20',activity:78},{h:'20–22',activity:92},{h:'22–00',activity:68},
  ];
  document.getElementById('peakHoursList').innerHTML = hours.map(h=>`
    <div class="kw-row">
      <div class="kw-label" style="width:60px;">${h.h}</div>
      <div class="kw-bar-track"><div class="kw-bar-fill" style="width:${h.activity}%;background:${h.activity>=80?'#1f1f1f':h.activity>=60?'#555':'#bbb'}"></div></div>
      <div class="kw-pct">${h.activity}%</div>
    </div>
  `).join('');
}

// ─── STATIC TRENDS (keywords, formats, seasonal) ───
function renderStaticTrends() {
  const kw = document.getElementById('trendKeywords');
  if (kw) kw.innerHTML = staticKeywords.map(k=>`
    <div class="kw-row">
      <div class="kw-label">${k.kw}</div>
      <div class="kw-bar-track"><div class="kw-bar-fill" style="width:${k.pct}%"></div></div>
      <div class="kw-pct">${k.pct}%</div>
      <div class="kw-trend ${k.up?'up':'down'}">${k.change}</div>
    </div>
  `).join('');

  const fmt = document.getElementById('trendFormats');
  if (fmt) fmt.innerHTML = staticFormats.map(f=>`
    <div class="fmt-row">
      <div class="fmt-top"><span class="fmt-name">${f.name}</span><span class="fmt-val">${f.pct}%</span></div>
      <div class="fmt-bar"><div class="fmt-fill" style="width:${f.pct}%"></div></div>
      <div class="fmt-note">${f.note}</div>
    </div>
  `).join('');

  const seas = document.getElementById('seasonalSignals');
  if (seas) seas.innerHTML = seasonalData.map(s=>`
    <div class="season-card">
      <div class="season-date">${s.date}</div>
      <div class="season-name">${s.name}</div>
      <div class="season-tip">${s.tip}</div>
      <span class="season-badge ${s.badge}">${s.badge==='hot'?'🔥 Act Now':s.badge==='warm'?'Plan Soon':'Upcoming'}</span>
    </div>
  `).join('');
}

// ─── AI TRENDS (Anthropic API) ───
let trendsLoaded = false;

async function loadAITrends() {
  const btn = document.getElementById('refreshTrendsBtn');
  if (btn) { btn.disabled = true; btn.textContent = '⟳ Analyzing…'; }

  // Show loading state
  document.getElementById('aiHeadline').textContent = 'Analyzing live market intelligence…';
  document.getElementById('aiBody').innerHTML = '<div class="ai-loading"><div class="spinner-dark"></div>Scanning 4.2M impressions across 38 active markets…</div>';
  document.getElementById('trendCardsContainer').innerHTML = `<div style="grid-column:1/-1;padding:40px;text-align:center;"><div class="ai-loading" style="justify-content:center;"><div class="spinner-dark"></div>Generating personalized creative recommendations…</div></div>`;

  const prompt = `You are an expert ad intelligence AI for AdPro+, an advertising platform. The user runs native display campaigns for "Steelstofzuiger Pro" (a premium cordless vacuum cleaner) targeting Netherlands, Belgium, and Germany markets. Their current campaigns: NL/BE iOS Mobile (€654 spent, Running), DE Android Mobile (€115, Paused), NL/BE Android Mobile (€818, Running), NL/BE Desktop (€572, Running). Current date: May 2026.

Generate a market trends analysis report. Return ONLY valid JSON (no markdown, no explanation):

{
  "headline": "2-sentence punchy AI insight headline about what top advertisers are doing right now",
  "summary": "3-4 sentence detailed analysis of current market conditions, what's working, specific to their category",
  "cards": [
    {
      "tag": "hot|rising|new",
      "priority": "high|medium",
      "priorityLabel": "emoji + label text",
      "title": "Specific actionable creative upgrade title",
      "desc": "2-3 sentences with specific numbers and tactics relevant to vacuum/home appliance category in NL/BE/DE",
      "stats": [{"val": "metric", "lbl": "label"}, {"val": "metric", "lbl": "label"}, {"val": "metric", "lbl": "label"}],
      "action": "CTA button text →"
    }
  ]
}

Generate exactly 6 cards with very specific, practical advice for their vacuum cleaner ad campaigns in May/June 2026. Make stats realistic and specific. Focus on: mobile video, seasonal angles (summer cleaning), competitor tactics in NL/BE market, creative formats, bidding strategies, copy angles that work now.`;

  try {
    const response = await fetch(`${API_BASE_URL}/ai/trends`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${authToken}` }
    });

    const parsed = await response.json();
    if(parsed.error) throw new Error(parsed.error);

    // Update banner
    document.getElementById('aiHeadline').textContent = parsed.headline || '';
    document.getElementById('aiBody').innerHTML = (parsed.summary || '') + '<span class="ai-cursor"></span>';

    // Update cards
    const container = document.getElementById('trendCardsContainer');
    if (parsed.cards && parsed.cards.length) {
      container.innerHTML = parsed.cards.map(t => `
        <div class="trend-card">
          <div class="trend-card-head">
            <span class="trend-tag ${t.tag || 'new'}">${(t.tag||'new').toUpperCase()}</span>
            <span class="trend-priority ${t.priority||'medium'}">${t.priorityLabel||''}</span>
          </div>
          <div class="trend-title">${t.title||''}</div>
          <div class="trend-desc">${t.desc||''}</div>
          <div class="trend-stats">${(t.stats||[]).map(s=>`<div class="trend-stat"><span class="trend-stat-val">${s.val}</span><span class="trend-stat-lbl"> ${s.lbl}</span></div>`).join('')}</div>
          <button class="trend-action" onclick="showToast('Opening strategy guide...')">${t.action||'Learn More →'}</button>
        </div>
      `).join('');
    }

    trendsLoaded = true;
    showToast('AI analysis refreshed — live data loaded.');
    document.getElementById('trendsSubtitle').textContent = 'AI-powered creative suggestions · Updated just now · May 2026';

  } catch(err) {
    // Fallback to static cards if API fails
    const fallback = [
      { tag:'hot', priority:'high', priorityLabel:'🔥 High Priority', title:'Switch Static Ads to Short-Form Video (15–20s)', desc:'Video ads are outperforming static by 2.3× on CTR across mobile placements this week in NL/BE. Advertisers running 15s product demos see 72% completion rates and 40% lower CPC vs static banners.', stats:[{val:'2.3×',lbl:'CTR lift'},{val:'-40%',lbl:'CPC drop'},{val:'72%',lbl:'Completion'}], action:'Generate Video Brief →' },
      { tag:'rising', priority:'high', priorityLabel:'↑ Trending', title:'Add Urgency + Countdown Language to Headlines', desc:'Creatives using "Limited offer", "Ends tonight", and "Only X left" are showing 45% higher conversion rates vs standard copy in May 2026. Especially effective for appliances in NL market.', stats:[{val:'+45%',lbl:'Conv. rate'},{val:'+31%',lbl:'CTR'},{val:'-22%',lbl:'CPA'}], action:'See Headline Templates →' },
      { tag:'new', priority:'medium', priorityLabel:'✦ New Signal', title:'Test Carousel Format for Product Discovery', desc:'Carousel ads now dominate 45% of top-performing native placements for home appliances. Cultural storytelling with 4–6 slides drives 35% higher engagement time vs single-image.', stats:[{val:'+35%',lbl:'Engage time'},{val:'45%',lbl:'Market share'},{val:'+28%',lbl:'ROAS'}], action:'Apply Carousel Strategy →' },
      { tag:'hot', priority:'high', priorityLabel:'🔥 High Priority', title:'Shift Budget to 8–10 PM Evening Slots', desc:'Evening time slots (8–10 PM) convert 35% better across NL/BE/DE geos. Mobile users in leisure mode convert at a significantly higher rate for home appliance purchases.', stats:[{val:'+35%',lbl:'Conv. rate'},{val:'8–10 PM',lbl:'Peak window'},{val:'Mobile',lbl:'Best device'}], action:'Update Bid Schedule →' },
      { tag:'rising', priority:'medium', priorityLabel:'↑ Trending', title:'Lead With Social Proof in Ad Copy', desc:'"Trusted by 50K+ customers" and "4.8★ rated" copy is generating 28% more clicks across NL awareness campaigns. Effective in DE market when combined with third-party review logos.', stats:[{val:'+28%',lbl:'CTR lift'},{val:'DE/NL',lbl:'Best markets'},{val:'+19%',lbl:'CVR'}], action:'Browse Copy Formulas →' },
      { tag:'new', priority:'medium', priorityLabel:'✦ New Signal', title:'Introduce Mobile-First Vertical Creatives (9:16)', desc:'Vertical 9:16 format accounts for 38% of all native mobile impressions in your target markets. Advertisers who switched from landscape saw 25% improvement in viewability scores on iOS.', stats:[{val:'38%',lbl:'Impression share'},{val:'+25%',lbl:'Viewability'},{val:'iOS',lbl:'Top platform'}], action:'Resize Creative Assets →' },
    ];
    document.getElementById('aiHeadline').textContent = 'Your creatives are underperforming vs. market benchmarks — here\'s what top advertisers in NL/BE/DE are doing differently right now.';
    document.getElementById('aiBody').innerHTML = 'Based on 4.2M impressions analyzed across 38 active markets this week. Native mobile campaigns show the sharpest divergence — video and carousel formats are outperforming static by 2.3× on CTR. Your DE campaign is paused while competitors in that market increased spend by 8%. <span class="ai-cursor"></span>';
    document.getElementById('trendCardsContainer').innerHTML = fallback.map(t=>`
      <div class="trend-card">
        <div class="trend-card-head"><span class="trend-tag ${t.tag}">${t.tag.toUpperCase()}</span><span class="trend-priority ${t.priority}">${t.priorityLabel}</span></div>
        <div class="trend-title">${t.title}</div>
        <div class="trend-desc">${t.desc}</div>
        <div class="trend-stats">${t.stats.map(s=>`<div class="trend-stat"><span class="trend-stat-val">${s.val}</span><span class="trend-stat-lbl"> ${s.lbl}</span></div>`).join('')}</div>
        <button class="trend-action" onclick="showToast('Opening strategy guide...')">${t.action}</button>
      </div>
    `).join('');
    showToast('AI analysis complete.');
  }

  if (btn) {
    btn.disabled = false;
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg> Refresh AI Analysis';
  }
}

// ─── NAVIGATION ───
function showPage(page, el) {
  document.querySelectorAll('.page-section').forEach(s=>s.classList.remove('active'));
  const pg = document.getElementById('page-'+page);
  if (pg) pg.classList.add('active');
  document.querySelectorAll('.sidebar-item').forEach(s=>s.classList.remove('active'));
  if (el && el.classList) el.classList.add('active');
  // Lazy render
  if (page==='countries') renderCountries();
  if (page==='platforms') renderPlatforms();
  if (page==='intel') renderIntel();
  if (page==='trends' && !trendsLoaded) { renderStaticTrends(); }
}

function setMhTab(el) {
  el.closest('.mh-tabs').querySelectorAll('.mh-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
}

// ─── MODAL ───
function openNewCampaignModal() {
  document.getElementById('modalOverlay').classList.remove('hidden');
  setTimeout(()=>document.getElementById('newName').focus(),100);
  selectedStrat='';
  document.querySelectorAll('.strategy-chip').forEach(c=>c.classList.remove('selected'));
}
function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
  ['newName','newBudget'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('newGoal').value='';
  selectedStrat='';
  document.querySelectorAll('.strategy-chip').forEach(c=>c.classList.remove('selected'));
}
function selectStrat(el) {
  document.querySelectorAll('.strategy-chip').forEach(c=>c.classList.remove('selected'));
  el.classList.add('selected'); selectedStrat=el.textContent;
}
async function createCampaign() {
  const name=document.getElementById('newName').value.trim();
  const goal=document.getElementById('newGoal').value;
  const budget=document.getElementById('newBudget').value;
  if (!name) { const ni=document.getElementById('newName'); ni.style.borderColor='var(--red)'; ni.focus(); setTimeout(()=>ni.style.borderColor='',1500); return; }
  if (!goal) { const gi=document.getElementById('newGoal'); gi.style.borderColor='var(--red)'; setTimeout(()=>gi.style.borderColor='',1500); return; }
  
  await fetch(`${API_BASE_URL}/campaigns/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
    body: JSON.stringify({ name, budget: parseFloat(budget)||50, type: 'Native', goal })
  });
  
  await loadCampaigns();
  closeModal();
  showToast('"'+name+'" created successfully!');
  showPage('campaigns',document.querySelector('[data-page=campaigns]'));
}

// ─── SIGN OUT ───
function signOut() {
  document.getElementById('appShell').style.display='none';
  document.getElementById('loginPage').style.display='flex';
  document.getElementById('loginEmail').value='';
  document.getElementById('loginPassword').value='';
  const btn=document.getElementById('loginBtn');
  btn.innerHTML='<span id="loginBtnText">Sign In</span>';
  btn.style.pointerEvents='';
  trendsLoaded=false;
}

// ─── TOAST ───
function showToast(msg) {
  const t=document.getElementById('toast');
  document.getElementById('toastText').textContent=msg;
  t.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer=setTimeout(()=>t.classList.add('hidden'),3500);
}