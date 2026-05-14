import re

with open(r'd:\majorproject\app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# 1. Variables
js = js.replace('let campaigns = [\n  { id:\'49037104\'', 'const API_BASE_URL = "http://localhost:10000";\nlet authToken = "";\nlet campaigns = [];\n/*')
js = js.replace('];\nlet selectedStrat = \'\';', '*/\nlet selectedStrat = \'\';')

# 2. doLogin
old_login = """function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pwd = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  errEl.classList.remove('show');
  if (!email || !email.includes('@')) { document.getElementById('loginEmail').classList.add('error'); setTimeout(()=>document.getElementById('loginEmail').classList.remove('error'),1500); return; }
  if (pwd !== '1234') { document.getElementById('loginPassword').classList.add('error'); errEl.classList.add('show'); setTimeout(()=>{document.getElementById('loginPassword').classList.remove('error');errEl.classList.remove('show');},3000); return; }
  const btn = document.getElementById('loginBtn');
  btn.innerHTML = '<div class="spinner"></div>';
  btn.style.pointerEvents = 'none';
  setTimeout(() => {
    const parts = email.split('@')[0].split(/[._-]/);
    const initials = parts.length>=2 ? (parts[0][0]+parts[1][0]).toUpperCase() : email.slice(0,2).toUpperCase();
    const name = parts.map(p=>p.charAt(0).toUpperCase()+p.slice(1)).join(' ');
    document.getElementById('userInitials').textContent = initials;
    document.getElementById('userLabel').textContent = name;
    document.getElementById('acName').textContent = name;
    document.getElementById('acEmail').textContent = email;
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('appShell').style.display = 'block';
    renderTable();
    renderAds();
    renderSites();
    renderStaticTrends();
    loadAITrends();
  }, 1000);
}"""

new_login = """async function doLogin() {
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
}"""
js = js.replace(old_login, new_login)

# 3. toggleCamp
old_toggle = """function toggleCamp(i,el) {
  campaigns[i].active = !campaigns[i].active;
  campaigns[i].status = campaigns[i].active ? 'Running' : 'Paused';
  el.classList.toggle('on'); el.classList.toggle('off');
  const badge = el.closest('tr').querySelector('.status-badge');
  badge.className = 'status-badge ' + campaigns[i].status.toLowerCase();
  badge.textContent = campaigns[i].status;
  showToast(campaigns[i].name.slice(0,30) + '… is now ' + campaigns[i].status);
}"""
new_toggle = """async function toggleCamp(i,el) {
  const id = campaigns[i].id;
  await fetch(`${API_BASE_URL}/campaigns/toggle/${id}`, {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${authToken}` }
  });
  await loadCampaigns();
  showToast(campaigns[i].name.slice(0,30) + '… status updated');
}"""
js = js.replace(old_toggle, new_toggle)

# 4. deleteCamp
old_delete = """function deleteCamp(i) {
  const name = campaigns[i].name;
  campaigns.splice(i,1);
  renderTable();
  showToast('"' + name.slice(0,30) + '…" removed.');
}"""
new_delete = """async function deleteCamp(i) {
  const id = campaigns[i].id;
  const name = campaigns[i].name;
  await fetch(`${API_BASE_URL}/campaigns/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${authToken}` }
  });
  await loadCampaigns();
  showToast('"' + name.slice(0,30) + '…" removed.');
}"""
js = js.replace(old_delete, new_delete)

# 5. duplicateCamp
old_dup = """function duplicateCamp(i) {
  const c = {...campaigns[i], id: String(49000000+Math.floor(Math.random()*99999)), name: campaigns[i].name + ' (Copy)', spent:'€0.00' };
  campaigns.splice(i+1,0,c);
  renderTable();
  showToast('Campaign duplicated.');
}"""
new_dup = """async function duplicateCamp(i) {
  const c = campaigns[i];
  const bud = parseFloat(c.budget.replace(/[^0-9.]/g,''))||50;
  await fetch(`${API_BASE_URL}/campaigns/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
    body: JSON.stringify({ name: c.name + ' (Copy)', budget: bud, type: c.type, goal: 'Maximise Conversions' })
  });
  await loadCampaigns();
  showToast('Campaign duplicated.');
}"""
js = js.replace(old_dup, new_dup)

# 6. createCampaign
old_create = """function createCampaign() {
  const name=document.getElementById('newName').value.trim();
  const goal=document.getElementById('newGoal').value;
  const budget=document.getElementById('newBudget').value;
  if (!name) { const ni=document.getElementById('newName'); ni.style.borderColor='var(--red)'; ni.focus(); setTimeout(()=>ni.style.borderColor='',1500); return; }
  if (!goal) { const gi=document.getElementById('newGoal'); gi.style.borderColor='var(--red)'; setTimeout(()=>gi.style.borderColor='',1500); return; }
  const id=String(49000000+Math.floor(Math.random()*99999));
  const bud=budget?`€${parseFloat(budget).toFixed(2)} Daily`:'€50.00 Daily';
  const cap=budget?`€${parseFloat(budget).toFixed(2)}`:'€50.00';
  campaigns.push({id,name,status:'Running',active:true,type:'Native',groupId:'96051',groupName:'NL / BE conv / S',spent:'€0.00',budget:bud,cap});
  renderTable();
  closeModal();
  showToast('"'+name+'" created successfully!');
  showPage('campaigns',document.querySelector('[data-page=campaigns]'));
}"""
new_create = """async function createCampaign() {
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
}"""
js = js.replace(old_create, new_create)

# 7. loadAITrends
old_fetch = """    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();
    const text = data.content?.[0]?.text || '';
    
    let parsed;
    try {
      const clean = text.replace(/```json|```/g,'').trim();
      parsed = JSON.parse(clean);
    } catch(e) {
      throw new Error('JSON parse failed');
    }"""
new_fetch = """    const response = await fetch(`${API_BASE_URL}/ai/trends`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${authToken}` }
    });

    const parsed = await response.json();
    if(parsed.error) throw new Error(parsed.error);"""
js = js.replace(old_fetch, new_fetch)

with open(r'd:\majorproject\app.js', 'w', encoding='utf-8') as f:
    f.write(js)

print("app.js updated successfully.")
