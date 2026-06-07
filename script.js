const $ = id => document.getElementById(id);

const queryInput = $('query');
const searchBtn = $('searchBtn');
const messageEl = $('message');
const resultEl = $('result');
const flagImg = $('flagImg');
const countryName = $('countryName');
const capitalEl = $('capital');
const regionEl = $('region');
const populationEl = $('population');
const currenciesEl = $('currencies');
const languagesEl = $('languages');

function showMessage(text, type = 'info'){
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
  messageEl.classList.remove('hidden');
}

function hideMessage(){
  messageEl.classList.add('hidden');
}

function showResult(){ resultEl.classList.remove('hidden'); }
function hideResult(){ resultEl.classList.add('hidden'); }

async function fetchCountry(name){
  hideResult();
  showMessage('Searching...', 'info');

  try{
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=false`);
    if(!res.ok){
      if(res.status === 404) throw new Error('No country found matching that name.');
      throw new Error('Failed to fetch country data.');
    }

    const data = await res.json();
    const c = data[0];
    if(!c) throw new Error('No country data found.');


    flagImg.src = c.flags && c.flags.svg ? c.flags.svg : (c.flags && c.flags.png ? c.flags.png : '');
    flagImg.alt = `${c.name.common} flag`;
    countryName.textContent = c.name.common || '—';
    capitalEl.textContent = (c.capital && c.capital.join(', ')) || '—';
    regionEl.textContent = c.region || '—';
    populationEl.textContent = c.population ? c.population.toLocaleString() : '—';

    if(c.currencies){
      const list = Object.values(c.currencies).map(cur => `${cur.name} (${cur.symbol || ''})`.trim());
      currenciesEl.textContent = list.join(', ');
    } else currenciesEl.textContent = '—';

    if(c.languages){
      languagesEl.textContent = Object.values(c.languages).join(', ');
    } else languagesEl.textContent = '—';

    hideMessage();
    showResult();
  } catch(err){
    showMessage(err.message || 'An error occurred', 'error');
  }
}

searchBtn.addEventListener('click', ()=>{
  const q = queryInput.value.trim();
  if(!q) { showMessage('Please enter a country name.', 'error'); return; }
  fetchCountry(q);
});

queryInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') searchBtn.click(); });

// Optional: sample placeholder
queryInput.placeholder = 'Try: Japan, Brazil, Germany, United States';