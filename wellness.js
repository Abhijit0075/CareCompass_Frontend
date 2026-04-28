const trackers = [
    { icon: "💧", label: "Water Intake", val: "1.8L", sub: "Goal: 2.5L", pct: 72 },
    { icon: "🚶", label: "Steps", val: "6,240", sub: "Goal: 10,000", pct: 62 },
    { icon: "😴", label: "Sleep", val: "7.2h", sub: "Goal: 8h", pct: 90 },
    { icon: "🔥", label: "Calories", val: "1,820", sub: "Goal: 2,200", pct: 83 },
];

const tGrid = document.getElementById('tracker-grid');
trackers.forEach(t => {
    tGrid.innerHTML += `
        <div class="tracker-card">
          <span class="tracker-icon">${t.icon}</span>
          <div class="tracker-label">${t.label}</div>
          <div class="tracker-val">${t.val}</div>
          <div class="tracker-sub">${t.sub}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:0%" data-pct="${t.pct}"></div></div>
        </div>`;
});

// animate bars
setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
    });
}, 300);

const tips = [
    { cat: "Hydration", emoji: "💧", bg: "linear-gradient(135deg,rgba(0,150,255,0.15),rgba(0,80,200,0.08))", title: "Start Your Day with Water", text: "Drink a glass of water before anything else. It kickstarts metabolism and flushes out overnight toxins." },
    { cat: "Nutrition", emoji: "🥗", bg: "linear-gradient(135deg,rgba(0,200,80,0.15),rgba(0,120,60,0.08))", title: "The Power of Colorful Plates", text: "Aim for 5 different colors on your plate daily. Each color represents unique phytonutrients your body needs." },
    { cat: "Fitness", emoji: "🏃", bg: "linear-gradient(135deg,rgba(255,106,0,0.15),rgba(200,50,0,0.08))", title: "10,000 Steps Myth Busted", text: "Even 6,000 steps a day significantly reduces risk of cardiovascular disease. Start small, stay consistent." },
    { cat: "Mental Health", emoji: "🧠", bg: "linear-gradient(135deg,rgba(150,0,255,0.15),rgba(100,0,200,0.08))", title: "2-Minute Mindfulness Break", text: "Close your eyes and focus only on your breath for 2 minutes. This resets your stress hormones effectively." },
    { cat: "Sleep", emoji: "😴", bg: "linear-gradient(135deg,rgba(0,100,200,0.15),rgba(0,50,150,0.08))", title: "The 10–3–2–1–0 Sleep Rule", text: "No caffeine 10hrs before bed, no alcohol 3hrs, no food 2hrs, no screens 1hr, and hit zero snooze." },
    { cat: "Fitness", emoji: "🤸", bg: "linear-gradient(135deg,rgba(255,200,0,0.12),rgba(200,100,0,0.08))", title: "Stretch Before You Stand", text: "Spend 5 minutes stretching in bed before rising. It increases blood flow and reduces morning stiffness." },
];

const tipsGrid = document.getElementById('tips-grid');
tips.forEach(tip => {
    tipsGrid.innerHTML += `
        <div class="tip-card">
          <div class="tip-top" style="background:${tip.bg}">${tip.emoji}</div>
          <div class="tip-body">
            <div class="tip-cat">${tip.cat}</div>
            <div class="tip-title">${tip.title}</div>
            <div class="tip-text">${tip.text}</div>
            <span class="read-more">Read more →</span>
          </div>
        </div>`;
});

document.querySelectorAll('.cat-btn').forEach(b => {
    b.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
    });
});