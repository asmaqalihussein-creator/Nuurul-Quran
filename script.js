// Ducooyinka oo dhammaystiran (Morning, Evening, Sleep, and General)
const adkaarData = {
    subax: [
        "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        "اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَـينا، وَبِكَ نَحْـيا وَبِكَ نَمـوتُ وَإِلَـيْكَ النُّـشور.",
        "اللّهُـمَّ أَنْتَ رَبِّـي لا إلهَ إلاّ أَنْتَ، خَلَقْتَنـي وَأَنا عَبْـدُك، وَأَنا عَلى عَهْـدِكَ وَوَعْـدِكَ ما اسْتَطَعْـت، أَعوذُ بِكَ مِنْ شَرِّ ما صَنَـعْت، أَبـوءُ لَكَ بِنِعْـمَتِكَ عَلَـيَّ وَأَبـوءُ بِذَنْـبي فَاغْفِـرْ لي فَإِنَّـهُ لا يَغْـفِرُ الذُّنـوبَ إِلاّ أَنْتَ. (Sayyidul Istighfar)",
        "اللّهُـمَّ إِنِّـي أَصْبَحْـتُ أُشْـهِدُك، وَأُشْـهِدُ حَمَلَـةَ عَـرْشِـك، وَمَلَائِكَتِك، وَجَمـيعَ خَلْـقِك، أَنَّـكَ أَنْتَ اللهُ لا إلهَ إلاّ أَنْتَ وَحْـدَكَ لا شَريكَ لَك، وَأَنَّ مُحَمّـداً عَبْـدُكَ وَرَسـولُك. (4 jeer)",
        "رَضيـتُ بِاللهِ رَبَّـاً وَبِالإسْلامِ ديـناً وَبِمُحَمَّـدٍ صلى الله عليه وسلم نَبِيّـاً. (3 jeer)",
        "سُبْحـانَ اللهِ وَبِحَمْـدِهِ عَدَدَ خَلْـقِه، وَرِضـا نَفْسِـه، وَزِنَـةَ عَـرْشِـه، وَمِدادَ كَلِمـاتِـه. (3 jeer)",
        "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
        "اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري، لا إلهَ إلاّ أَنْتَ. (3 jeer)"
    ],
    galabta: [
        "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        "اللّهُـمَّ بِكَ أَمْسَـينا وَبِكَ أَصْـبَحْنا، وَبِكَ نَحْـيا وَبِكَ نَمـوتُ وَإِلَـيْكَ المَصـير.",
        "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ. (3 jeer)",
        "اللّهُـمَّ إِنِّـي أَمْسَيْتُ أُشْـهِدُك، وَأُشْـهِدُ حَمَلَـةَ عَـرْشِـك، وَمَلَائِكَتِك، وَجَمـيعَ خَلْـقِك، أَنَّـكَ أَنْتَ اللهُ لا إلهَ إلاّ أَنْتَ وَحْـدَكَ لا شَريكَ لَك.",
        "حَسْبِيَ اللّهُ لا إلهَ إلاّ هُوَ عَلَـيهِ تَوَكَّـلتُ وَهُوَ رَبُّ العَرْشِ العَظـيم. (7 jeer)",
        "اللّهُـمَّ ما أَمْسى بي مِـن نِعْـمَةٍ أَو بِأَحَـدٍ مِـن خَلْـقِك، فَمِـنْكَ وَحْـدَكَ لا شريكَ لَك، فَلَكَ الْحَمْـدُ وَلَكَ الشُّكْـر.",
        "بِسـمِ اللهِ الذي لا يَضُـرُّ مَعَ اسمِـهِ شَيءٌ في الأرْضِ وَلا في السّمـاءِ وَهُوَ السّمـيعُ العَلـيم. (3 jeer)"
    ],
    hurdo: [
        "بِاسْمِكَ اللّهُمَّ أَمُوتُ وَأَحْيَا.",
        "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.",
        "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ. (3 jeer)",
        "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ.",
        "Akhriso: Ayatul Kursi, Al-Ikhlas, Al-Falaq, iyo An-Naas.",
        "Subxaanallaah (33), Alxamdulillaah (33), Allaahu Akbar (34)."
    ],
    duco: [
        "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.",
        "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.",
        "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",
        "يا مُقَلِّبَ القُلُوبِ ثَبِّت قَلبي عَالى دِينِكَ.",
        "اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ.",
        "لا إلهَ إلاّ أَنْتَ سُبْحانَكَ إِنِّي كُنْتُ مِنَ الظّالِمينَ."
    ]
};

function showAdkar(type, button) {
    const list = adkaarData[type];
    const box = document.getElementById('adkar-display-box');

    if (!list) return;

    document.querySelectorAll('.adkar-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (button) button.classList.add('active');

    box.innerHTML = list.map(item => `
        <div class="adkar-item">
            ${item}
        </div>
    `).join('');

    box.scrollTop = 0;
}

let count = 0;

function updateCounter(name, arabic, isMainTap = false) {
    const valElement = document.getElementById('counter-value');
    
    if (isMainTap) {
        count++;
        valElement.classList.remove('pulse-effect');
        void valElement.offsetWidth;
        valElement.classList.add('pulse-effect');
    } else {
        count = 0;
        document.getElementById('current-dhikir').innerText = name;
        document.getElementById('arabic-dhikir').innerText = arabic;
    }
    
    valElement.innerText = count;
}

function resetCounter() {
    count = 0;
    document.getElementById('counter-value').innerText = count;
}

let showFavsOnly = false;

function searchSurah() {
    let input = document.getElementById('surahSearch').value.toLowerCase();
    let cards = document.getElementsByClassName('surah-card');
    let favorites = [];
    try {
        favorites = JSON.parse(localStorage.getItem('favSurahs')) || [];
    } catch (e) {
        favorites = [];
    }
    
    for (let i = 0; i < cards.length; i++) {
        let surahName = cards[i].innerText.toLowerCase();
        let surahId = parseInt(cards[i].getAttribute('data-id'));
        
        const matchesSearch = surahName.includes(input);
        const matchesFav = !showFavsOnly || favorites.includes(surahId);

        if (matchesSearch && matchesFav) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function displayUser(name) {
    const firstLetter = name.charAt(0).toUpperCase();
    // Hubi haddii magacu yahay Carabi si loo siiyo font qurxoon
    const isArabic = /[\u0600-\u06FF]/.test(name);
    
    const nameHtml = `<span>${name} <i class="fas fa-heart heart-pulse" style="color: #e74c3c; ${isArabic ? 'margin-right: 10px;' : 'margin-left: 10px;'}"></i></span>`;

    document.getElementById('user-display').innerHTML = `
        <div class="profile-chip" onclick="toggleUserMenu()">
            <div class="user-avatar-small">${firstLetter}</div>
            ${nameHtml}
            <i class="fas fa-chevron-down" style="font-size: 10px; color: #d4af37; margin-left:5px;"></i>
        </div>
        <div id="user-dropdown" style="display:none; position:absolute; top:55px; right:0; width:180px; z-index:1001; background:white; border-radius:10px; box-shadow:0 10px 25px rgba(0,0,0,0.2); padding:10px;">
            <button onclick="logout()" class="logout-link" style="width:100%; margin:0; cursor:pointer;">
               <i class="fas fa-sign-out-alt"></i> Logout (Ka Bax)
            </button>
        </div>
    `;
}

function logout() {
    try {
        localStorage.removeItem('userName');
    } catch (e) {}
    location.reload();
}

function checkAuth() {
    try {
        const savedName = localStorage.getItem('userName');
        if (savedName) displayUser(savedName);
    } catch (e) {}
}

function handleAuth() {
    const email = document.getElementById('user-email').value.trim();
    const pass = document.getElementById('user-pass').value;
    const err = document.getElementById('login-error');

    if (email.length < 3 || pass.length < 4) {
        err.innerText = "Fadlan qor magacaaga (ugu yaraan 3 xarfo)!";
        err.style.display = "block";
    } else {
        err.style.display = "none";
        const username = email.split('@')[0];
        try {
            localStorage.setItem('userName', username);
        } catch (e) {}
        displayUser(username);
        toggleModal('login-modal');
    }
}

function toggleUserMenu() {
    const drop = document.getElementById('user-dropdown');
    if (drop) {
        drop.style.display = (drop.style.display === "none") ? "block" : "none";
    }
}

async function fetchSurahs() {
    const list = document.getElementById('surah-list');
    if (!list) return;
    
    list.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding:50px;">
            <i class="fas fa-book fa-spin fa-3x" style="color: #2ecc71; margin-bottom: 15px;"></i>
            <p style="font-weight: bold; color: #2ecc71;">Kitaabka waa la soo ridayayaa...</p>
        </div>
    `;

    try {
        const res = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await res.json();
        
        let favorites = [];
        try {
            favorites = JSON.parse(localStorage.getItem('favSurahs')) || [];
        } catch (e) {
            favorites = [];
        }
        
        list.innerHTML = data.data.map(s => `
            <div class="surah-card" data-id="${s.number}" style="position:relative;">
                <i class="${favorites.includes(s.number) ? 'fas' : 'far'} fa-heart favorite-btn" 
                   onclick="toggleFavorite(${s.number}, this)" 
                   style="position:absolute; top:15px; right:15px; cursor:pointer; color:#d4af37; font-size:1.2rem;">
                </i>
                <h3>${s.number}. ${s.name}</h3>
                <p style="margin-bottom:10px;">${s.englishName}</p>
                <div class="surah-card-buttons">
                    <button onclick="readSurah(${s.number})" style="background:var(--primary); color:white; border:none; padding:10px; border-radius:8px; cursor:pointer; font-weight:bold;">
                        <i class="fas fa-book-open"></i> Tafsiirka & Akhriska
                    </button>
                    <button onclick="playAudio(${s.number})" class="btn-play" style="width:100%; border:none; border-radius:8px; padding:10px; cursor:pointer; font-weight:bold; background:var(--gold); color:var(--primary);">
                        <i class="fas fa-play"></i> Dhageyso (Al-Aafasy)
                    </button>
                </div>
            </div>
        `).join('');
    } catch (err) {
        list.innerHTML = "<p style='color:#d00; padding:20px;'>Internet-kaaga hubi, xogta lama keeni karo.</p>";
    }
}

function toggleFavorite(id, icon) {
    let favorites = [];
    try {
        favorites = JSON.parse(localStorage.getItem('favSurahs')) || [];
    } catch (e) {
        return;
    }
    const index = favorites.indexOf(id);

    if (index > -1) {
        favorites.splice(index, 1);
        icon.classList.replace('fas', 'far');
    } else {
        favorites.push(id);
        icon.classList.replace('far', 'fas');
    }

    try {
        localStorage.setItem('favSurahs', JSON.stringify(favorites));
    } catch (e) {}
    
    // If we are currently filtering by favorites, refresh the view
    if (showFavsOnly) searchSurah();
}

function toggleFavFilter() {
    showFavsOnly = !showFavsOnly;
    const btnIcon = document.querySelector('#fav-filter-btn i');
    
    if (showFavsOnly) {
        btnIcon.classList.replace('far', 'fas');
        btnIcon.style.color = "#e74c3c"; // Red when active
    } else {
        btnIcon.classList.replace('fas', 'far');
        btnIcon.style.color = "#d4af37";
    }
    
    searchSurah();
}

async function readSurah(id) {
    const box = document.getElementById('quran-text');
    if (!box) return;
    
    box.innerHTML = "<h3 style='text-align:center; color:#999;'>Waa la soo ridayayaa...</h3>";
    toggleModal('read-modal');

    // Reset scroll and progress bar marka suurad cusub la furayo
    const quranArea = document.getElementById('quran-text');
    const progressBar = document.getElementById('reading-progress-bar');
    if (quranArea) quranArea.scrollTop = 0;
    if (progressBar) progressBar.style.width = '0%';

    try {
        const [arRes, soRes] = await Promise.all([
            fetch(`https://api.alquran.cloud/v1/surah/${id}`),
            fetch(`https://api.alquran.cloud/v1/surah/${id}/so.abduh`)
        ]);
        
        if (!arRes.ok || !soRes.ok) throw new Error('API Error');
        
        const ar = await arRes.json();
        const so = await soRes.json();

        // Update UI info
        try {
            localStorage.setItem('lastReadSurah', JSON.stringify({ id, name: ar.data.name }));
        } catch (e) {}
        updateLastReadUI();

        // Spacer weyn (80px) si aysan Header-ka X-ka u daboolin aayadaha 1-aad iyo 2-aad
        let html = `<div style="padding-top:80px;">`;
        html += `<h2 style="text-align:center; font-family:'Amiri'; color:#d4af37; margin-bottom:40px; font-size:2.8rem;">${ar.data.name}</h2>`;
        
        // Ku dar Bisinka haddii aysan ahayn Suuradda Al-Tawbah (9)
        // Al-Fatiha (1) Bisinka waa aayadda 1-aad, markaas looma baahna in lagu daro haddii API-gu keenayo.
        // Laakiin suuradaha kale Bisinka badiyaa API-ga kuma jiro aayad ahaan.
        if (id !== 1 && id !== 9) {
            html += `<p style="text-align:center; font-family:'Amiri'; font-size:2.2rem; color:var(--gold); margin-bottom:30px; border-bottom:1px solid #eee; padding-bottom:10px;">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>`;
        }
        
        ar.data.ayahs.forEach((ayah, i) => {
            let tafsiirText = (so.data.ayahs[i] && so.data.ayahs[i].text) ? so.data.ayahs[i].text : 'Tafsiir maahan';
            html += `
                <div style="margin-bottom:30px; border-bottom:2px solid rgba(212,175,55,0.2); padding-bottom:20px;">
                    <p style="font-family:'Amiri'; font-size:2rem; text-align:right; direction:rtl; line-height:3.5rem; color:#d4af37; margin-bottom:15px;">${ayah.text} <span style="color:#064e3b; font-size:1.2rem;">(${ayah.numberInSurah})</span></p>
                    <p style="text-align:left; color:#666; font-size:1rem; line-height:1.8; margin-top:10px;"><strong>Tafsiir:</strong> ${tafsiirText}</p>
                </div>
            `;
        });
        html += `</div>`;
        box.innerHTML = html;
    } catch (e) { 
        box.innerHTML = "<p style='color:#d00; padding:20px;'>Khalad: " + e.message + "</p>"; 
    }
}

function playAudio(id) {
    const bar = document.getElementById('player-bar');
    const audio = document.getElementById('main-audio');
    const nowPlaying = document.getElementById('now-playing');
    const reciterDisplay = document.getElementById('reciter-name');

    if (!bar || !audio) {
        return;
    }

    // Waxaan u soo celiyey sidii hore (Al-Aafasy)
    const audioUrl = `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${id}.mp3`;
    const reciterName = "Mishari Al-Alafasy";
    
    audio.pause();
    
    bar.style.display = "flex";
    audio.src = audioUrl;
    audio.load(); 
    
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            if (nowPlaying) nowPlaying.innerText = `Cilad baa dhacday!`;
        });
    }

    if (nowPlaying) nowPlaying.innerText = "Suuradda " + id;
    if (reciterDisplay) reciterDisplay.innerText = reciterName;
}

function closePlayer() {
    const audio = document.getElementById('main-audio');
    const playerBar = document.getElementById('player-bar');
    
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
    if (playerBar) {
        playerBar.style.display = "none";
    }
}

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const icon = document.getElementById('theme-icon');
    if (icon) {
        if (newTheme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.error('Modal not found:', modalId);
        return;
    }
    const isHidden = modal.style.display === 'none' || !modal.style.display;
    modal.style.display = isHidden ? 'flex' : 'none';
}

// Last Read Logic
function updateLastReadUI() {
    let lastRead = null;
    try {
        lastRead = JSON.parse(localStorage.getItem('lastReadSurah'));
    } catch (e) {}

    const btn = document.getElementById('last-read-btn');
    const nameSpan = document.getElementById('last-surah-name');
    
    if (lastRead && btn && nameSpan) {
        btn.style.display = 'inline-flex';
        nameSpan.innerText = lastRead.name;
    }
}

function continueReading() {
    let lastRead = null;
    try {
        lastRead = JSON.parse(localStorage.getItem('lastReadSurah'));
    } catch (e) {}

    if (lastRead) {
        readSurah(lastRead.id);
    }
}

function sendToWhatsApp() {
    const nameInput = document.getElementById('waName');
    const msgInput = document.getElementById('waMsg');
    
    if (!nameInput || !msgInput) {
        alert("WhatsApp form inputs not found!");
        return;
    }
    
    const name = nameInput.value.trim();
    const msg = msgInput.value.trim();
    const phone = "252614698349";

    if (name === "" || msg === "") {
        alert("Fadlan qor magacaaga iyo farriinta aad rabto!");
        return;
    }

    const message = `*Farriin Cusub oo ka timid Nuurul Qur'aan*%0A%0A*Magaca:* ${name}%0A*Farriinta:* ${msg}`;
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
}

function sendWhatsAppFooter() {
    const nameInput = document.getElementById('waNameFooter');
    const msgInput = document.getElementById('waMsgFooter');
    
    if (!nameInput || !msgInput) {
        alert("WhatsApp footer form inputs not found!");
        return;
    }
    
    const name = nameInput.value.trim();
    const msg = msgInput.value.trim();
    const phone = "252614698349";

    if (name === "" || msg === "") {
        alert("Fadlan qor magacaaga iyo farriinta aad rabto!");
        return;
    }

    const message = `*Farriin Cusub oo ka timid Nuurul Qur'aan*%0A%0A*Magaca:* ${name}%0A*Farriinta:* ${msg}`;
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
    
    nameInput.value = '';
    msgInput.value = '';
}

function initializeTheme() {
    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem('theme') || 'light';
    } catch (e) {}

    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const icon = document.getElementById('theme-icon');
    if (icon) {
        if (savedTheme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

async function fetchDailyAyah() {
    try {
        const randomAyah = Math.floor(Math.random() * 6236) + 1;
        const [arRes, soRes] = await Promise.all([
            fetch(`https://api.alquran.cloud/v1/ayah/${randomAyah}`),
            fetch(`https://api.alquran.cloud/v1/ayah/${randomAyah}/so.abduh`)
        ]);
        const arData = await arRes.json();
        const soData = await soRes.json();
        
        document.getElementById('daily-arabic').innerText = arData.data.text;
        document.getElementById('daily-somali').innerText = soData.data.text;
        document.getElementById('daily-info').innerText = `${arData.data.surah.name} : ${arData.data.numberInSurah}`;
    } catch (err) {
        console.error("Daily Ayah Error:", err);
    }
}

// Initialize when page loads
window.addEventListener('load', function() {
    initializeTheme();
    checkAuth();
    fetchSurahs();
    updateLastReadUI();
    fetchDailyAyah();

    // Reading Progress Tracking
    const quranArea = document.getElementById('quran-text');
    if (quranArea) {
        quranArea.addEventListener('scroll', () => {
            const totalHeight = quranArea.scrollHeight - quranArea.clientHeight;
            if (totalHeight > 0) {
                const progress = (quranArea.scrollTop / totalHeight) * 100;
                const bar = document.getElementById('reading-progress-bar');
                if (bar) bar.style.width = `${progress}%`;
            }
        });
    }
});

// Fallback for older browsers
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeTheme();
        fetchSurahs();
    });
}