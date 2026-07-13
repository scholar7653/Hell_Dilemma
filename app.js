// Hell's Dilemma Web Game JS Logic

// --- 1. Sound Synthesizer (Web Audio API) ---
class SoundSynth {
    constructor() {
        this.ctx = null;
    }
    
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }
    
    playClick() {
        try {
            this.init();
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.frequency.setValueAtTime(350, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.1);
            
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
            
            osc.start();
            osc.stop(this.ctx.currentTime + 0.1);
        } catch (e) { console.warn("Audio Context block:", e); }
    }
    
    playTick() {
        try {
            this.init();
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.frequency.setValueAtTime(880, this.ctx.currentTime);
            
            gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
            
            osc.start();
            osc.stop(this.ctx.currentTime + 0.05);
        } catch (e) {}
    }

    playWarningTick() {
        try {
            this.init();
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
            
            gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
            
            osc.start();
            osc.stop(this.ctx.currentTime + 0.08);
        } catch (e) {}
    }
    
    playReveal() {
        try {
            this.init();
            const now = this.ctx.currentTime;
            const osc1 = this.ctx.createOscillator();
            const osc2 = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc1.type = 'sawtooth';
            osc2.type = 'sine';
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc1.frequency.setValueAtTime(65, now);
            osc1.frequency.linearRampToValueAtTime(260, now + 0.5);
            osc2.frequency.setValueAtTime(110, now);
            osc2.frequency.linearRampToValueAtTime(390, now + 0.5);
            
            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.22, now + 0.4);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
            
            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + 1.0);
            osc2.stop(now + 1.0);
        } catch (e) {}
    }
    
    playChime() {
        try {
            this.init();
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(293.66, now); // D4
            osc.frequency.setValueAtTime(349.23, now + 0.1); // F4
            osc.frequency.setValueAtTime(440.00, now + 0.2); // A4
            osc.frequency.setValueAtTime(587.33, now + 0.3); // D5
            
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
            
            osc.start(now);
            osc.stop(now + 0.6);
        } catch (e) {}
    }

    playWheelTick() {
        try {
            this.init();
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, this.ctx.currentTime);
            gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.03);
        } catch (e) {}
    }
}

const synth = new SoundSynth();

// --- 2. Default Question Bank ---
const DEFAULT_QUESTIONS = [
    // 同學會回憶類
    {
        id: 'r1',
        category: 'reunion',
        optionA: '現場解鎖並公開你的個人手機相簿，交由在場所有人輪流翻閱 5 分鐘',
        optionB: '現場向高中時的死對頭（或班導師）跪下大聲道歉，並承認當年是自己不懂事',
        percentA: 38,
        percentB: 62,
        commentary: '隱私跟尊嚴，真是一個極致的靈魂拷問！'
    },
    {
        id: 'r2',
        category: 'reunion',
        optionA: '現在撥打給現任伴侶，大喊「其實我還是忘不掉高中前任，我今天心動了！」，開啟擴音且 10 分鐘內不能澄清是遊戲',
        optionB: '在所有老同學面前，與高中交往過的舊情人/現場最討厭的同學，手牽手深情對視並擁抱 30 秒',
        percentA: 15,
        percentB: 85,
        commentary: '這通電話打出去，同學會結束大概可以直接去民政局辦分手了。'
    },
    {
        id: 'r3',
        category: 'reunion',
        optionA: '在全班面前承認你高中時曾偷偷討厭、在背後說過壞話的三位在座同學名字，並當場說明原因',
        optionB: '現場挑選一位在座同學，大聲指名他/她現在看起來「混得最差/外表變化最崩壞」的五個理由',
        percentA: 47,
        percentB: 53,
        commentary: '這根本是在現場製造流血衝突！不論選哪個，今晚都有人要絕交。'
    },
    {
        id: 'r4',
        category: 'reunion',
        optionA: '現場大合照時，站在最中間擺出「極度阿官/鹹濕羞恥」的姿勢，並上傳到所有公開社群平台',
        optionB: '當場公布你目前的銀行活存餘額、股票庫存、負債金額，並大聲把數字唸出來',
        percentA: 56,
        percentB: 44,
        commentary: '肉體羞恥 vs 財務裸奔，這就是大人的地獄選擇。'
    },
    {
        id: 'r5',
        category: 'reunion',
        optionA: '回到高中指考/學測前一個月，重新體驗每天讀書 14 小時、週週模擬考的地獄生活',
        optionB: '回去上一整年的高中體育課，而且每堂課都要進行跑三千公尺大測驗（沒跑完要重修）',
        percentA: 41,
        percentB: 59,
        commentary: '看來大家寧願摧毀肉體，也不想再經歷一次升學大考的精神折磨。'
    },
    // 荒謬日常類
    {
        id: 'a1',
        category: 'absurd',
        optionA: '每次你笑的時候，身體都會不由自主地發出巨大的放屁聲（即使在正式場合）',
        optionB: '每次別人笑的時候，你都必須立刻對他們大聲打噴嚏，將黏液噴在對方身上',
        percentA: 45,
        percentB: 55,
        commentary: '這就是所謂的「把自己的快樂建築在放屁上，或別人的快樂建築在黏液上」。'
    },
    {
        id: 'a2',
        category: 'absurd',
        optionA: '獲得十億台幣，但你這輩子只要看到高中同學，都必須朝他們臉上吐口水',
        optionB: '維持現狀，但你只要與任何人對視超過三秒，就會自動大聲唱出中華民國國歌',
        percentA: 78,
        percentB: 22,
        commentary: '吐口水可以用一萬紅包致歉，但隨時唱國歌真的會被安檢帶走。'
    },
    {
        id: 'a3',
        category: 'absurd',
        optionA: '每次你遇到升職、中獎等喜事，你最親近的家人就會遭遇一整天無法控制的強烈噴射腹瀉',
        optionB: '每次你看到有不幸悲劇發生（如有人跌倒），你都會控制不住地發出極度猖狂的魔王笑聲',
        percentA: 52,
        percentB: 48,
        commentary: '做個無情的冷血魔王，還是當個孝順的腹瀉家庭守護者？'
    },
    {
        id: 'a4',
        category: 'absurd',
        optionA: '擁有超能力可以隱形，但每次隱形時都會發出極其刺耳的嗩吶喇叭聲',
        optionB: '擁有超能力可以飛行，但高度不能超過 50 公分，且必須保持蛙泳姿勢',
        percentA: 32,
        percentB: 68,
        commentary: '隱形卻自帶嗩吶配樂，這根本是「潛行失敗」的經典典範。'
    },
    // 社交死亡類
    {
        id: 's1',
        category: 'social',
        optionA: '誤把向另一半撒嬌的噁心語音訊息發到公司百人群組（包含董事長）',
        optionB: '在家庭大群組裡不小心分享了你最不可告人的色色網頁瀏覽紀錄截圖',
        percentA: 49,
        percentB: 51,
        commentary: '不管是社會性死亡還是家庭性死亡，直接買張去火星的單程機票最實在。'
    },
    {
        id: 's2',
        category: 'social',
        optionA: '去高級餐廳跟曖昧對象約會發現沒帶錢，必須留下來幫忙刷馬桶一整晚',
        optionB: '在人潮擁擠的捷運上耳機突然斷線，擴音播放你最愛的中二動漫呻吟聲',
        percentA: 70,
        percentB: 30,
        commentary: '刷馬桶至少能表現你的踏實誠懇，耳機斷線會讓你直接昇華。'
    },
    {
        id: 's3',
        category: 'social',
        optionA: '每次跟別人握手，你的手汗都會像水龍頭一樣噴湧而出',
        optionB: '每次你向別人問好，你的嘴裡都會飛出一隻虛擬的飛天蒼蠅',
        percentA: 37,
        percentB: 63,
        commentary: '手汗還能推託是熱情，嘴裡飛出蒼蠅大概就只能當魔法師了。'
    }
];

// --- 3. Punishment Wheel Pool ---
const PUNISHMENTS = [
    "少數派喝一杯！🍻",
    "猶豫最久的人現場自拍一張醜照傳到高中群組！📷",
    "少數派向右邊的人大方深情告白一分鐘！❤️",
    "選A的人跟選B的人互相拍打肩膀安慰三秒！🤝",
    "全場乾杯！為我們回不去的青春致敬！🥂",
    "少數派講出自己高中時最尷尬的外號由來！🏫",
    "少數派現場表演一個高中時的中二大絕招式！✨",
    "少數派自爆一個高中時的小祕密（作弊/暗戀）！🤫",
    "大冒險！少數派跟左邊的人深情對視10秒不許笑！👁️",
    "少數派接受大合照時擺出最羞恥的動漫姿勢！👯"
];

// --- 4. Game State Variables ---
let currentCategory = 'all';
let gameMode = 'single'; // 'single' (click reveals) or 'party' (timer reveals)
let questionsPool = [];
let currentQuestionIndex = -1;
let isRevealed = false;
let customQuestions = [];
let countdownVal = 15;
let timerInterval = null;

// --- 5. DOM Elements ---
const arena = document.getElementById('arena');
const cardA = document.getElementById('card-a');
const cardB = document.getElementById('card-b');
const textA = document.getElementById('text-a');
const textB = document.getElementById('text-b');
const statsA = document.getElementById('stats-a');
const statsB = document.getElementById('stats-b');
const percentA = document.getElementById('percent-a');
const percentB = document.getElementById('percent-b');
const barA = document.getElementById('bar-a');
const barB = document.getElementById('bar-b');
const votesA = document.getElementById('votes-a');
const votesB = document.getElementById('votes-b');

const modeToggleBtn = document.getElementById('mode-toggle-btn');
const btnOpenCreator = document.getElementById('btn-open-creator');
const btnOpenPunishment = document.getElementById('btn-open-punishment');
const actionBtn = document.getElementById('action-btn');
const interactionTip = document.getElementById('interaction-tip');
const timerContainer = document.getElementById('timer-container');
const timerText = document.getElementById('timer-text');
const timerProgress = document.getElementById('timer-progress');
const commentaryToast = document.getElementById('commentary-toast');

// Modals
const creatorModal = document.getElementById('creator-modal');
const creatorClose = document.getElementById('creator-close');
const customQuestionForm = document.getElementById('custom-question-form');
const customQuestionsList = document.getElementById('custom-questions-list');
const customCountText = document.getElementById('custom-count');

const punishmentModal = document.getElementById('punishment-modal');
const punishmentClose = document.getElementById('punishment-close');
const btnSpin = document.getElementById('btn-spin');
const punishmentWheel = document.getElementById('punishment-wheel');
const punishmentText = document.getElementById('punishment-text');

// --- 6. Initialization ---
function initGame() {
    loadCustomQuestions();
    setupEventListeners();
    setupCanvasParticles();
    filterAndShuffleQuestions();
    
    // Set default mode UI
    setGameMode('single');
    loadNextQuestion();
}

// --- 7. LocalStorage Custom Questions ---
function loadCustomQuestions() {
    const saved = localStorage.getItem('hell_dilemma_custom');
    if (saved) {
        try {
            customQuestions = JSON.parse(saved);
        } catch (e) {
            customQuestions = [];
        }
    }
    updateCustomQuestionsUI();
}

function saveCustomQuestions() {
    localStorage.setItem('hell_dilemma_custom', JSON.stringify(customQuestions));
    updateCustomQuestionsUI();
}

function updateCustomQuestionsUI() {
    customCountText.textContent = customQuestions.length;
    
    if (customQuestions.length === 0) {
        customQuestionsList.innerHTML = `
            <div style="padding: 20px; text-align: center; color: var(--text-muted);">
                目前沒有自訂題目，快把同學的黑歷史寫進去吧！
            </div>
        `;
        return;
    }
    
    customQuestionsList.innerHTML = customQuestions.map((q, idx) => `
        <div class="custom-list-item">
            <div class="custom-list-content">
                <div class="custom-list-title">A: ${escapeHtml(q.optionA)}</div>
                <div class="custom-list-desc">B: ${escapeHtml(q.optionB)} [${escapeHtml(getCategoryLabel(q.category))}]</div>
            </div>
            <button class="btn-delete" onclick="deleteCustomQuestion(${idx})" title="刪除">🗑️</button>
        </div>
    `).join('');
}

window.deleteCustomQuestion = function(index) {
    synth.playClick();
    customQuestions.splice(index, 1);
    saveCustomQuestions();
    // Refresh the pool without resetting current index if possible
    filterAndShuffleQuestions(false);
};

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getCategoryLabel(cat) {
    switch (cat) {
        case 'reunion': return '同學會回憶';
        case 'absurd': return '荒謬日常';
        case 'social': return '社交死亡';
        default: return '自訂';
    }
}

// --- 8. Question Pool Manager ---
function filterAndShuffleQuestions(resetCurrent = true) {
    let combined = [];
    
    // Add default questions based on category filter
    if (currentCategory === 'all') {
        combined = [...DEFAULT_QUESTIONS];
        // Add custom questions
        const customMapped = customQuestions.map((q, idx) => ({
            id: `c_${idx}`,
            category: 'custom',
            optionA: q.optionA,
            optionB: q.optionB,
            percentA: 50,
            percentB: 50,
            commentary: '這是現場同學加的自訂料！真刺激！'
        }));
        combined = combined.concat(customMapped);
    } else if (currentCategory === 'custom') {
        combined = customQuestions.map((q, idx) => ({
            id: `c_${idx}`,
            category: 'custom',
            optionA: q.optionA,
            optionB: q.optionB,
            percentA: 50,
            percentB: 50,
            commentary: '這是現場同學加的自訂料！真刺激！'
        }));
    } else {
        // filter default and custom by selected category
        const defaultFiltered = DEFAULT_QUESTIONS.filter(q => q.category === currentCategory);
        const customFiltered = customQuestions
            .filter(q => q.category === currentCategory)
            .map((q, idx) => ({
                id: `c_f_${idx}`,
                category: 'custom',
                optionA: q.optionA,
                optionB: q.optionB,
                percentA: 50,
                percentB: 50,
                commentary: '這是現場同學加的自訂料！真刺激！'
            }));
        combined = defaultFiltered.concat(customFiltered);
    }

    // Shuffle questions
    for (let i = combined.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [combined[i], combined[j]] = [combined[j], combined[i]];
    }

    questionsPool = combined;
    if (resetCurrent) {
        currentQuestionIndex = -1;
    }
}

// --- 9. Game Flow ---
function loadNextQuestion() {
    isRevealed = false;
    
    // Cleanup revealed state
    arena.classList.remove('revealed');
    cardA.classList.remove('selected', 'disabled');
    cardB.classList.remove('selected', 'disabled');
    
    // Reset heights/anim states
    barA.style.width = '0%';
    barB.style.width = '0%';
    
    if (questionsPool.length === 0) {
        textA.textContent = "沒有題目可用。";
        textB.textContent = "請切換分類，或是立即點選上方「自訂內梗」新增題目！";
        actionBtn.style.display = 'none';
        return;
    }
    
    actionBtn.style.display = 'inline-flex';
    
    currentQuestionIndex++;
    if (currentQuestionIndex >= questionsPool.length) {
        // Reshuffle and start over
        filterAndShuffleQuestions(true);
        currentQuestionIndex = 0;
    }
    
    const currentQ = questionsPool[currentQuestionIndex];
    textA.textContent = currentQ.optionA;
    textB.textContent = currentQ.optionB;
    
    // Prepare vote counts (simulate a random total votes between 150 and 600)
    const totalVotes = Math.floor(Math.random() * 450) + 150;
    const votesValA = Math.round(totalVotes * (currentQ.percentA / 100));
    const votesValB = totalVotes - votesValA;
    
    percentA.textContent = `${currentQ.percentA}%`;
    percentB.textContent = `${currentQ.percentB}%`;
    votesA.textContent = `${votesValA} 票`;
    votesB.textContent = `${votesValB} 票`;
    
    // Setup controls based on mode
    if (gameMode === 'party') {
        startPartyTimer();
        actionBtn.innerHTML = `<span>揭曉答案 🔮</span>`;
        actionBtn.className = "btn btn-primary animated-bounce";
        interactionTip.innerHTML = `<span>📣 大夥開始辯論！時間到點擊「揭曉答案」</span>`;
    } else {
        stopPartyTimer();
        actionBtn.style.display = 'none'; // Will show when they click an option
        interactionTip.innerHTML = `<span>💡 點擊上方卡片進行選擇！</span>`;
    }
}

function selectOption(selected) {
    if (isRevealed) return;
    isRevealed = true;
    
    synth.playClick();
    synth.playReveal();
    
    // Mark selection
    if (selected === 'a') {
        cardA.classList.add('selected');
        cardB.classList.add('disabled');
    } else if (selected === 'b') {
        cardB.classList.add('selected');
        cardA.classList.add('disabled');
    } else {
        // In party mode, just disable clicks
        cardA.classList.add('disabled');
        cardB.classList.add('disabled');
    }
    
    // Reveal stats
    arena.classList.add('revealed');
    
    const currentQ = questionsPool[currentQuestionIndex];
    
    // Animate progress bars
    setTimeout(() => {
        barA.style.width = `${currentQ.percentA}%`;
        barB.style.width = `${currentQ.percentB}%`;
    }, 100);
    
    // Show Toast
    showCommentary(currentQ.commentary);
    
    // Update Action Button
    actionBtn.style.display = 'inline-flex';
    actionBtn.innerHTML = `<span>下一題 😈</span>`;
    actionBtn.className = "btn btn-primary";
    interactionTip.innerHTML = `<span>🎉 抉擇完成！點選下一題或觸發懲罰輪盤</span>`;
}

function showCommentary(text) {
    commentaryToast.textContent = text;
    commentaryToast.classList.add('show');
    setTimeout(() => {
        commentaryToast.classList.remove('show');
    }, 4500);
}

// --- 10. Game Mode Control ---
function setGameMode(mode) {
    gameMode = mode;
    if (gameMode === 'party') {
        modeToggleBtn.innerHTML = `<span>🔥 同學會投影模式</span>`;
        modeToggleBtn.className = "btn btn-accent-a";
        timerContainer.style.display = 'flex';
    } else {
        modeToggleBtn.innerHTML = `<span>🎮 一般挑戰模式</span>`;
        modeToggleBtn.className = "btn btn-primary";
        timerContainer.style.display = 'none';
        stopPartyTimer();
    }
    loadNextQuestion();
}

// --- 11. Party Countdown Timer ---
const RING_DASH_ARRAY = 2 * Math.PI * 18; // radius = 18

function startPartyTimer() {
    stopPartyTimer();
    countdownVal = 15;
    timerText.textContent = countdownVal;
    timerContainer.classList.remove('warning');
    setTimerProgress(1);
    
    timerInterval = setInterval(() => {
        countdownVal--;
        timerText.textContent = countdownVal;
        
        // Progress ring
        setTimerProgress(countdownVal / 15);
        
        if (countdownVal <= 5 && countdownVal > 0) {
            timerContainer.classList.add('warning');
            synth.playWarningTick();
        } else if (countdownVal <= 0) {
            clearInterval(timerInterval);
            timerText.textContent = "💥";
            synth.playWarningTick();
            // Optional: dramatic tone when time expires
        } else {
            synth.playTick();
        }
    }, 1000);
}

function stopPartyTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function setTimerProgress(fraction) {
    const offset = RING_DASH_ARRAY - (fraction * RING_DASH_ARRAY);
    timerProgress.style.strokeDasharray = `${RING_DASH_ARRAY}px`;
    timerProgress.style.strokeDashoffset = `${offset}px`;
}

// --- 12. Punishment Wheel Spin ---
let isSpinning = false;

function openPunishmentModal() {
    synth.playClick();
    punishmentModal.classList.add('open');
    punishmentText.textContent = "準備接受審判...";
    punishmentWheel.className = "punishment-wheel-outer subtle-spinning";
}

function spinPunishmentWheel() {
    if (isSpinning) return;
    isSpinning = true;
    
    // Start fast spin animation
    punishmentWheel.className = "punishment-wheel-outer spinning";
    punishmentText.textContent = "命運輪盤轉動中...";
    
    let duration = 3000; // 3 seconds spin
    let tickCount = 0;
    
    // Play tick tick tick ticking sound
    const audioTicker = setInterval(() => {
        synth.playWheelTick();
        tickCount++;
    }, 100);
    
    setTimeout(() => {
        clearInterval(audioTicker);
        isSpinning = false;
        
        // Pick random punishment
        const randomPunish = PUNISHMENTS[Math.floor(Math.random() * PUNISHMENTS.length)];
        
        // Stop spinning and display result
        punishmentWheel.className = "punishment-wheel-outer subtle-spinning";
        punishmentText.textContent = randomPunish;
        
        synth.playChime();
    }, duration);
}

// --- 13. Canvas Particle Engine ---
function setupCanvasParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 50;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = -(Math.random() * 1.5 + 0.6);
            this.radius = Math.random() * 2.5 + 0.8;
            this.alpha = Math.random() * 0.5 + 0.2;
            this.decay = Math.random() * 0.003 + 0.001;
            
            // Choose color based on screen side
            // Left side = Red/Orange sparks, Right side = Cyan/Blue sparks
            if (this.x < width / 2) {
                // Red/Orange/Pink
                const r = 255;
                const g = Math.floor(Math.random() * 100 + 40); // 40-140
                const b = Math.floor(Math.random() * 60);
                this.color = `${r}, ${g}, ${b}`;
            } else {
                // Cyan/Blue/Purple
                const r = Math.floor(Math.random() * 80);
                const g = Math.floor(Math.random() * 120 + 130); // 130-250
                const b = 255;
                this.color = `${r}, ${g}, ${b}`;
            }
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.decay;
            
            // horizontal sway
            this.vx += Math.sin(this.y * 0.02) * 0.02;
            
            if (this.alpha <= 0 || this.y < -10 || this.x < 0 || this.x > width) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            // Spark glow
            ctx.shadowBlur = this.radius * 3;
            ctx.shadowColor = `rgba(${this.color}, 0.8)`;
            
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, 1)`;
            ctx.fill();
            ctx.restore();
        }
    }
    
    const particles = [];
    const maxParticles = 65;
    
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// --- 14. Event Listeners ---
function setupEventListeners() {
    // Mode toggle
    modeToggleBtn.addEventListener('click', () => {
        synth.playClick();
        setGameMode(gameMode === 'single' ? 'party' : 'single');
    });
    
    // Card Clicks
    cardA.addEventListener('click', () => {
        if (!isRevealed && gameMode === 'single') {
            selectOption('a');
        }
    });
    
    cardB.addEventListener('click', () => {
        if (!isRevealed && gameMode === 'single') {
            selectOption('b');
        }
    });
    
    // Action Button Click (Next question OR Reveal)
    actionBtn.addEventListener('click', () => {
        synth.playClick();
        if (gameMode === 'party' && !isRevealed) {
            selectOption('party-reveal');
        } else {
            loadNextQuestion();
        }
    });
    
    // Category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            synth.playClick();
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category;
            filterAndShuffleQuestions(true);
            loadNextQuestion();
        });
    });
    
    // Creator Modal Open / Close
    btnOpenCreator.addEventListener('click', () => {
        synth.playClick();
        creatorModal.classList.add('open');
    });
    
    creatorClose.addEventListener('click', () => {
        synth.playClick();
        creatorModal.classList.remove('open');
    });
    
    creatorModal.addEventListener('click', (e) => {
        if (e.target === creatorModal) {
            creatorModal.classList.remove('open');
        }
    });
    
    // Custom Form Submit
    customQuestionForm.addEventListener('submit', () => {
        const optionAVal = document.getElementById('input-option-a').value.trim();
        const optionBVal = document.getElementById('input-option-b').value.trim();
        const categoryVal = document.getElementById('input-category').value;
        
        if (optionAVal && optionBVal) {
            customQuestions.push({
                optionA: optionAVal,
                optionB: optionBVal,
                category: categoryVal
            });
            saveCustomQuestions();
            
            // Reset form fields
            document.getElementById('input-option-a').value = '';
            document.getElementById('input-option-b').value = '';
            
            // Play success chime
            synth.playChime();
            
            // Re-shuffle pool including new question
            filterAndShuffleQuestions(false);
            
            // Alert user briefly
            showCommentary("自訂題目已成功存入！");
        }
    });
    
    // Punishment Modal Open / Close
    btnOpenPunishment.addEventListener('click', () => {
        openPunishmentModal();
    });
    
    punishmentClose.addEventListener('click', () => {
        synth.playClick();
        punishmentModal.classList.remove('open');
    });
    
    punishmentModal.addEventListener('click', (e) => {
        if (e.target === punishmentModal) {
            punishmentModal.classList.remove('open');
        }
    });
    
    btnSpin.addEventListener('click', () => {
        spinPunishmentWheel();
    });
    
    // Global initial click to activate audio context for chrome/browsers
    document.addEventListener('click', () => {
        synth.init();
    }, { once: true });
}

// Start Game on Page Load
window.addEventListener('DOMContentLoaded', initGame);
