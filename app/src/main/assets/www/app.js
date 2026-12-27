let currentTab = 'feed';
let currentCat = 'top';
let currentSearch = '';
let articles = [];
let savedList = JSON.parse(localStorage.getItem('dn2_saved') || '[]');

const ICON_AUDIO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`;
const ICON_SHARE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>`;
const ICON_SAVE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`;

// Direct HD-Image RSS Feeds (No Python server required!)
const FEEDS = {
  mr: {
    top: 'https://feeds.bbci.co.uk/marathi/rss.xml',
    maharashtra: 'https://marathi.abplive.com/news/maharashtra/feed',
    sheti: 'https://news.google.com/rss/search?q=sheti+OR+bajarbhav+OR+pikvima+maharashtra&hl=mr&gl=IN&ceid=IN:mr',
    jobs: 'https://news.google.com/rss/search?q=sarkari+yojana+OR+bharti+maharashtra&hl=mr&gl=IN&ceid=IN:mr',
    sports: 'https://marathi.abplive.com/sports/feed',
    business: 'https://marathi.abplive.com/business/feed',
    tech: 'https://marathi.abplive.com/technology/feed',
    entertainment: 'https://marathi.abplive.com/entertainment/feed'
  },
  hi: {
    top: 'https://feeds.bbci.co.uk/hindi/rss.xml',
    maharashtra: 'https://www.abplive.com/states/maharashtra/feed',
    sheti: 'https://news.google.com/rss/search?q=kisan+OR+agriculture+india&hl=hi&gl=IN&ceid=IN:hi',
    jobs: 'https://news.google.com/rss/search?q=sarkari+naukri+OR+yojana&hl=hi&gl=IN&ceid=IN:hi',
    sports: 'https://www.abplive.com/sports/feed',
    business: 'https://www.abplive.com/business/feed',
    tech: 'https://www.abplive.com/technology/feed',
    entertainment: 'https://www.abplive.com/entertainment/feed'
  },
  en: {
    top: 'https://feeds.feedburner.com/ndtvnews-top-stories',
    maharashtra: 'https://timesofindia.indiatimes.com/rssfeeds/-2128838597.cms',
    sheti: 'https://news.google.com/rss/search?q=india+agriculture+farmers&hl=en-IN&gl=IN&ceid=IN:en',
    jobs: 'https://news.google.com/rss/search?q=india+government+jobs+scheme&hl=en-IN&gl=IN&ceid=IN:en',
    sports: 'https://feeds.feedburner.com/ndtvsports-latest',
    business: 'https://feeds.feedburner.com/ndtvprofit-latest',
    tech: 'https://feeds.feedburner.com/gadgets360-latest',
    entertainment: 'https://feeds.feedburner.com/ndtvmovies-latest'
  },
  gu: { top: 'https://feeds.bbci.co.uk/gujarati/rss.xml' },
  ta: { top: 'https://feeds.bbci.co.uk/tamil/rss.xml' },
  te: { top: 'https://feeds.bbci.co.uk/telugu/rss.xml' }
};

// High-Res Editorial Fallback Photos by Category
const FALLBACK_IMGS = {
  top: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
  maharashtra: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80',
  sheti: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
  jobs: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
  sports: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
  business: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
  tech: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
  entertainment: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80'
};

const LIVE_CHANNELS = [
  { name: 'ABP Majha Live (Marathi)', embed: 'https://www.youtube.com/embed/live_stream?channel=UCH7nv1A9xIrAifZJNvt7cgA' },
  { name: 'TV9 Marathi Live', embed: 'https://www.youtube.com/embed/live_stream?channel=UCdOSeEq9Cs2Pco7OCn2_i5w' },
  { name: 'Zee 24 Taas Live', embed: 'https://www.youtube.com/embed/live_stream?channel=UCVbsFo8aCgvIRIO9RYwsQMA' },
  { name: 'Aaj Tak Live (Hindi)', embed: 'https://www.youtube.com/embed/live_stream?channel=UCt4t-jeY85JegMlZ-E5UWtA' },
  { name: 'NDTV 24x7 Live (English)', embed: 'https://www.youtube.com/embed/live_stream?channel=UCZFMm1mMw0F81Z37aaEzTUA' }
];

const DISTRICTS = [
  { name: 'Jalna', sub: 'Jalna & Marathwada Updates' },
  { name: 'Chh. Sambhajinagar', sub: 'City & Industrial News' },
  { name: 'Pune', sub: 'IT, Education & Traffic' },
  { name: 'Mumbai', sub: 'Local, Politics & Finance' },
  { name: 'Nagpur', sub: 'Vidarbha & Assembly' },
  { name: 'Nashik', sub: 'Kanda Market & Grapes' },
  { name: 'Kolhapur', sub: 'Western Maharashtra' },
  { name: 'Buldhana', sub: 'Local & Agriculture' }
];

// Hide Splash Screen
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('splash').classList.add('hide'), 1100);
  loadWeather();
  loadNews();
});

// Live Weather (Open-Meteo Free API - No Key Needed)
async function loadWeather() {
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=19.83&longitude=75.88&current_weather=true');
    const d = await r.json();
    if (d.current_weather) {
      document.getElementById('weatherTxt').innerHTML = `MH <b>${Math.round(d.current_weather.temperature)}°C</b>`;
    }
  } catch (e) {}
}

function toggleTheme() {
  document.body.classList.toggle('light');
  localStorage.setItem('dn2_theme', document.body.classList.contains('light') ? 'light' : 'dark');
}
if (localStorage.getItem('dn2_theme') === 'light') document.body.classList.add('light');

function toggleSearch() {
  const el = document.getElementById('searchWrap');
  el.classList.toggle('open');
  if (el.classList.contains('open')) document.getElementById('searchInput').focus();
}

function runSearch(customQuery = '') {
  currentSearch = customQuery || document.getElementById('searchInput').value.trim();
  if (currentTab !== 'feed' && currentTab !== 'shorts') switchTab('feed');
  loadNews();
}

function setCat(cat, btn) {
  currentCat = cat;
  currentSearch = '';
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.cat-chip').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (currentTab !== 'feed' && currentTab !== 'shorts') switchTab('feed');
  else loadNews();
}

function switchTab(tab) {
  currentTab = tab;
  window.speechSynthesis.cancel();
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-' + tab).classList.add('active');
  const main = document.getElementById('content');
  const showCats = (tab === 'feed' || tab === 'shorts');
  document.getElementById('catBar').style.display = showCats ? 'flex' : 'none';
  main.classList.toggle('no-cats', !showCats);
  main.classList.toggle('shorts-mode', tab === 'shorts');
  renderView();
}

function speakText(text) {
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const lang = document.getElementById('langSel').value;
  u.lang = lang === 'en' ? 'en-IN' : lang + '-IN';
  u.rate = 0.95;
  window.speechSynthesis.speak(u);
}

function shareArticle(idx, fromSaved = false) {
  const item = fromSaved ? savedList[idx] : articles[idx];
  if (!item) return;
  const msg = `${item.title}\n\nRead on DAILY NEWS: ${item.link}`;
  if (navigator.share) {
    navigator.share({ title: 'DAILY NEWS', text: item.title, url: item.link }).catch(() => {});
  } else {
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
  }
}

function toggleSave(idx) {
  const item = articles[idx];
  if (!item) return;
  const pos = savedList.findIndex(s => s.title === item.title);
  if (pos >= 0) savedList.splice(pos, 1);
  else savedList.unshift(item);
  localStorage.setItem('dn2_saved', JSON.stringify(savedList));
  renderView();
}

function openReader(idx, fromSaved = false) {
  const item = fromSaved ? savedList[idx] : articles[idx];
  if (!item) return;
  document.getElementById('mImg').src = item.img;
  document.getElementById('mSource').innerText = item.source;
  document.getElementById('mTitle').innerText = item.title;
  document.getElementById('mDesc').innerText = item.desc;
  document.getElementById('mLink').href = item.link;
  document.getElementById('mSpeak').onclick = () => speakText(item.title + '. ' + item.desc);
  document.getElementById('mShare').onclick = () => shareArticle(idx, fromSaved);
  document.getElementById('readerModal').classList.add('open');
  if (window.AdBridge) window.AdBridge.onArticleOpen();
}

function closeReader() {
  window.speechSynthesis.cancel();
  document.getElementById('readerModal').classList.remove('open');
}

function cleanText(html) {
  const div = document.createElement('div');
  div.innerHTML = html || '';
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

function pickImage(item, cat) {
  if (item.thumbnail && item.thumbnail.startsWith('http')) return item.thumbnail;
  if (item.enclosure && item.enclosure.link && item.enclosure.link.startsWith('http')) return item.enclosure.link;
  const m = (item.description || '').match(/<img[^>]+src="([^"]+)"/);
  if (m && m[1].startsWith('http')) return m[1];
  return FALLBACK_IMGS[cat] || FALLBACK_IMGS.top;
}

async function loadNews() {
  const main = document.getElementById('content');
  main.innerHTML = `<div class="loader-box"><div class="spinner"></div><span>Loading HD live news...</span></div>`;
  const lang = document.getElementById('langSel').value;
  let rssUrl = '';
  if (currentSearch) {
    const hl = lang === 'en' ? 'en-IN' : lang;
    rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(currentSearch)}&hl=${hl}&gl=IN&ceid=IN:${lang}`;
  } else {
    const langObj = FEEDS[lang] || FEEDS.mr;
    rssUrl = langObj[currentCat] || langObj.top;
  }

  try {
    const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    const res = await fetch(api);
    const data = await res.json();
    const feedTitle = (data.feed && data.feed.title) ? data.feed.title.split('-')[0].trim() : 'DAILY NEWS';
    articles = (data.items || []).map(it => ({
      title: it.title.rsplit ? it.title : it.title.replace(/\s-\s[^-]+$/, ''),
      desc: cleanText(it.description).slice(0, 220) || 'Tap to read the complete news report.',
      link: it.link || '#',
      pub: (it.pubDate || '').slice(0, 16),
      source: it.author || feedTitle,
      img: pickImage(it, currentCat)
    }));

    if (articles.length) {
      document.getElementById('tickerTxt').innerText = articles.slice(0, 5).map(a => a.title).join('   •   ');
    }
    renderView();
  } catch (e) {
    main.innerHTML = `<div class="loader-box"><span>Unable to load live feed. Check internet & retry.</span></div>`;
  }
}

function renderView() {
  const main = document.getElementById('content');
  main.scrollTop = 0;

  if (currentTab === 'tv') {
    main.innerHTML = LIVE_CHANNELS.map(ch => `
      <div class="tv-card">
        <div class="tv-head">
          <h3>${ch.name}</h3>
          <span class="live-tag">LIVE</span>
        </div>
        <iframe class="tv-frame" src="${ch.embed}" allowfullscreen></iframe>
      </div>`).join('');
    return;
  }

  if (currentTab === 'local') {
    main.innerHTML = `
      <div class="sec-title">Maharashtra District News <span>Tap City</span></div>
      <div class="district-grid">
        ${DISTRICTS.map(d => `
          <button class="dist-btn" onclick="runSearch('${d.name} news')">
            <b>${d.name}</b>
            <span>${d.sub}</span>
          </button>`).join('')}
      </div>
      <div class="sec-title">Daily Utility Quick Feeds <span>Live</span></div>
      <div class="district-grid">
        <button class="dist-btn" onclick="runSearch('Maharashtra bajarbhav kanda kapus')">
          <b>Bajarbhav Live</b><span>Kapus, Soyabean, Kanda</span>
        </button>
        <button class="dist-btn" onclick="runSearch('Gold Silver price today India')">
          <b>Gold & Silver</b><span>Today's Market Rate</span>
        </button>
        <button class="dist-btn" onclick="runSearch('Maharashtra sarkari yojana GR')">
          <b>Sarkari Yojana</b><span>Latest GR & Schemes</span>
        </button>
        <button class="dist-btn" onclick="runSearch('Cricket live score India')">
          <b>Cricket Live</b><span>Match Updates & Scores</span>
        </button>
      </div>`;
    return;
  }

  if (currentTab === 'saved') {
    if (!savedList.length) {
      main.innerHTML = `<div class="loader-box"><span>No saved stories yet. Tap Save on any article.</span></div>`;
      return;
    }
    main.innerHTML = savedList.map((item, i) => `
      <article class="news-card" onclick="openReader(${i}, true)">
        <div class="news-row">
          <img class="news-thumb" src="${item.img}" alt="">
          <div class="news-info">
            <div class="news-meta"><span class="source-tag">${item.source}</span><span>${item.pub}</span></div>
            <h3>${item.title}</h3>
          </div>
        </div>
      </article>`).join('');
    return;
  }

  if (currentTab === 'shorts') {
    main.innerHTML = articles.map((item, i) => {
      const isSaved = savedList.some(s => s.title === item.title);
      return `
      <section class="short-slide">
        <div class="short-card">
          <div class="short-img-wrap">
            <img src="${item.img}" alt="">
            <span class="source-tag">${item.source}</span>
          </div>
          <div class="short-body">
            <div>
              <h2>${item.title}</h2>
              <p>${item.desc}</p>
            </div>
            <div class="card-actions">
              <button class="act-pill" onclick="speakText(articles[${i}].title)">${ICON_AUDIO} Listen</button>
              <button class="act-pill ${isSaved ? 'saved' : ''}" onclick="toggleSave(${i})">${ICON_SAVE} ${isSaved ? 'Saved' : 'Save'}</button>
              <button class="act-pill" onclick="shareArticle(${i})">${ICON_SHARE} Share</button>
              <a class="act-pill" href="${item.link}" target="_blank">Full</a>
            </div>
          </div>
        </div>
      </section>`;
    }).join('');
    return;
  }

  // Home Magazine Feed
  if (!articles.length) {
    main.innerHTML = `<div class="loader-box"><span>No stories found.</span></div>`;
    return;
  }

  const hero = articles[0];
  let html = `
    <article class="hero-card" onclick="openReader(0)">
      <img src="${hero.img}" alt="">
      <div class="hero-overlay">
        <span class="hero-badge">TOP STORY • ${hero.source}</span>
        <h2>${hero.title}</h2>
        <div class="hero-meta">${hero.pub}</div>
      </div>
    </article>`;

  if (articles.length > 4) {
    html += `<div class="sec-title">Trending Now <span>Swipe</span></div><div class="h-scroll">`;
    articles.slice(1, 6).forEach((it, idx) => {
      html += `
        <div class="mini-card" onclick="openReader(${idx + 1})">
          <img src="${it.img}" alt="">
          <div class="mini-body">
            <span>${it.source}</span>
            <h4>${it.title}</h4>
          </div>
        </div>`;
    });
    html += `</div><div class="sec-title">Latest Updates <span>Live</span></div>`;
  }

  articles.slice(6).forEach((item, offset) => {
    const i = offset + 6;
    const isSaved = savedList.some(s => s.title === item.title);
    html += `
      <article class="news-card" onclick="openReader(${i})">
        <div class="news-row">
          <img class="news-thumb" src="${item.img}" alt="">
          <div class="news-info">
            <div class="news-meta"><span class="source-tag">${item.source}</span><span>${item.pub}</span></div>
            <h3>${item.title}</h3>
          </div>
        </div>
        <div class="card-actions" onclick="event.stopPropagation()">
          <button class="act-pill" onclick="speakText(articles[${i}].title)">${ICON_AUDIO} Listen</button>
          <button class="act-pill ${isSaved ? 'saved' : ''}" onclick="toggleSave(${i})">${ICON_SAVE} ${isSaved ? 'Saved' : 'Save'}</button>
          <button class="act-pill" onclick="shareArticle(${i})">${ICON_SHARE} Share</button>
        </div>
      </article>`;
  });

  main.innerHTML = html;
}
