const YOU = 'পাখি';
const BATASHI = 'বাতাশি';

const stories = [
    `প্রিয় ${BATASHI},\n\nসেই প্রথম দেখায় তোমার চোখে ছিল এক অদ্ভুত শান্তি। মনে হয়েছিল, এই পৃথিবীর সমস্ত বিশ্রাম যেন তোমার দৃষ্টিতে লুকিয়ে আছে।`,
    `প্রিয় ${BATASHI},\n\nপ্রথম কথাগুলো ছিল কোমল, সুরেলা। তোমার কণ্ঠের প্রতিটা শব্দে আমি নতুন জীবন খুঁজে পেয়েছিলাম।`,
    `প্রিয় ${BATASHI},\n\nতুমি হাসলে সূর্য ওঠে, তুমি চুপ থাকলে পৃথিবীও থেমে যায়। তোমার ভালোবাসার ছোট ছোট ছোঁয়ায় আমি পূর্ণ।`,
    `প্রিয় ${BATASHI},\n\nচুপচাপ সন্ধ্যায় আমরা দুজন, আকাশের নিচে। তোমার নিঃশ্বাসের গন্ধে পৃথিবীটা যেন আরও সুন্দর হয়ে যায়।`,
    `প্রিয় ${BATASHI},\n\nসবকিছুর পরেও শুধু একটাই সত্যি — তুমি আমার জীবন, আমার জান্নাত। আমি তোমায় ভালোবাসি অসীমভাবে ❤️\n\nসদা তোমার,\n${YOU}`
];

const overlay = document.getElementById('overlay');
const storyEl = document.getElementById('story');
const cards = document.querySelectorAll('.card');
const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const loveBtn = document.getElementById('loveBtn');
const hearts = document.getElementById('hearts');
let idx = 0, typingTimer = null;

function openStory(i) {
    idx = i;
    overlay.classList.add('show');
    typeText(stories[i]);
    spawnHearts(10);
}

function closeStory() {
    overlay.classList.remove('show');
    storyEl.textContent = '';
}

function typeText(text) {
    clearInterval(typingTimer);
    storyEl.textContent = '';
    let pos = 0;
    typingTimer = setInterval(() => {
        if (pos >= text.length) { clearInterval(typingTimer); return; }
        storyEl.textContent += text[pos++];
    }, 25);
}

cards.forEach(c => c.addEventListener('click', () => openStory(+c.dataset.idx)));
closeBtn.addEventListener('click', closeStory);
prevBtn.addEventListener('click', () => { idx = (idx - 1 + stories.length) % stories.length; typeText(stories[idx]); });
nextBtn.addEventListener('click', () => { idx = (idx + 1) % stories.length; typeText(stories[idx]); });

loveBtn.addEventListener('click', () => {
    storyEl.innerHTML = `<div class="final"><div class="big-heart">❤️</div><h2>তুমি ছাড়া কিছুই পূর্ণ নয়, ${BATASHI}.</h2><p style="color:var(--muted)">সদা তোমার, ${YOU}</p></div>`;
    spawnHearts(30);
});

function spawnHearts(count = 8) {
    for (let i = 0; i < count; i++) {
        const el = document.createElement('i');
        el.textContent = '❤';
        el.style.left = Math.random() * 100 + '%';
        el.style.fontSize = (14 + Math.random() * 30) + 'px';
        el.style.animationDuration = (4 + Math.random() * 4) + 's';
        hearts.appendChild(el);
        setTimeout(() => el.remove(), 8000);
    }
}

const bg = document.getElementById('bgMusic');
document.addEventListener('click', function once() {
    if (bg) bg.play().catch(err => console.log('Autoplay blocked:', err));
    document.removeEventListener('click', once);
});

document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('show')) return;
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'Escape') closeBtn.click();
});
