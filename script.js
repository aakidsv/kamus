let wordList = [];

const fileTXT = document.getElementById('fileTXT');
const statusText = document.getElementById('status');
const prefixInput = document.getElementById('prefixInput');
const suffixInput = document.getElementById('suffixInput');
const searchBtn = document.getElementById('searchBtn');
const resultsList = document.getElementById('results-list');
const sortType = document.getElementById('sortType');

// Load TXT
fileTXT.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    statusText.innerText = "⏳ Sedang memproses kata...";
    
    const reader = new FileReader();
    reader.onload = function(event) {
        const lines = event.target.result.split('\n');
        const setWords = new Set(); // Biar ga ada kata duplikat

        lines.forEach(line => {
            // Bersihin kata: hapus titik, angka, dan koma
            let clean = line.split(',')[0]
                            .replace(/\./g, '')
                            .replace(/\d/g, '')
                            .trim();
            
            if (clean.length >= 3) {
                setWords.add(clean.toLowerCase());
            }
        });

        wordList = Array.from(setWords);
        statusText.innerHTML = `✅ <b>${wordList.length.toLocaleString()}</b> kata siap digerebek!`;
        
        // Aktifin UI
        [prefixInput, suffixInput, searchBtn, sortType].forEach(el => el.disabled = false);
    };
    reader.readAsText(file);
});

// Search Action
searchBtn.addEventListener('click', function() {
    const pre = prefixInput.value.trim().toLowerCase();
    const suf = suffixInput.value.trim().toLowerCase();
    const sort = sortType.value;
    
    if(!pre && !suf) return;

    // Filter Ganda
    let filtered = wordList.filter(word => {
        const matchPre = pre ? word.startsWith(pre) : true;
        const matchSuf = suf ? word.endsWith(suf) : true;
        return matchPre && matchSuf;
    });

    // Sorting
    if(sort === 'short') filtered.sort((a, b) => a.length - b.length);
    if(sort === 'long') filtered.sort((a, b) => b.length - a.length);

    // Render (Limit 150)
    resultsList.innerHTML = "";
    document.getElementById('results-count').innerHTML = `<p style="color:var(--text-dim); font-size:13px; margin-bottom:15px;">Ditemukan ${filtered.length} kata cocok.</p>`;

    if(filtered.length === 0) {
        resultsList.innerHTML = "<div class='empty-state'>Kaga ada kata yang cocok bro.</div>";
        return;
    }

    filtered.slice(0, 150).forEach(word => {
        const div = document.createElement('div');
        div.className = 'result-item';
        div.innerHTML = `<div class="word-text">${word}</div>`;
        resultsList.appendChild(div);
    });
});

// Shortcut Enter
[prefixInput, suffixInput].forEach(inp => {
    inp.addEventListener('keyup', (e) => { if(e.key === 'Enter') searchBtn.click(); });
});