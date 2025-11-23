// لعبة الودة - script.js
const startBtn = document.getElementById('startBtn');
const resetBestBtn = document.getElementById('resetBestBtn');
const timeEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const gameArea = document.getElementById('game-area');

let timeLeft = 30;       // مدة اللعبة بالثواني
let score = 0;
let gameInterval = null;
let spawnInterval = null;
let running = false;

// استرجاع أفضل نتيجة من التخزين المحلي
const BEST_KEY = 'bravello_best_looda';
bestEl.textContent = localStorage.getItem(BEST_KEY) || 0;

function startGame(){
  if (running) return;
  running = true;
  score = 0;
  timeLeft = 30;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  startBtn.textContent = 'جاري اللعب...';
  startBtn.disabled = true;

  // كل ثانية ننقص الوقت
  gameInterval = setInterval(()=>{
    timeLeft--;
    timeEl.textContent = timeLeft;
    if(timeLeft <= 0) endGame();
  }, 1000);

  // كل 700ms نجلب قلب جديد (تزداد الصعوبة مع الوقت)
  spawnInterval = setInterval(spawnHeart, 700);
}

function endGame(){
  running = false;
  startBtn.disabled = false;
  startBtn.textContent = 'ابدأ اللعبة';
  clearInterval(gameInterval);
  clearInterval(spawnInterval);
  removeAllHearts();

  // حفظ أفضل نتيجة
  const best = Number(localStorage.getItem(BEST_KEY) || 0);
  if(score > best){
    localStorage.setItem(BEST_KEY, score);
    bestEl.textContent = score;
  }

  // الانتقال لصفحة جديدة
  // غيّر الرابط حسب الصفحة التي تريدها
  window.location.href = "result.html?score=" + score;
}


  // حفظ أفضل نتيجة
  const best = Number(localStorage.getItem(BEST_KEY) || 0);
  if(score > best){
    localStorage.setItem(BEST_KEY, score);
    bestEl.textContent = score;
    alert('مبروك! أفضل نتيجة جديدة: ' + score);
  } else {
    alert('انتهت اللعبة! نقاطك: ' + score);
  }


function spawnHeart(){
  // إنشاء عنصر قلب
  const heart = document.createElement('div');
  heart.classList.add('heart','pop');
  heart.innerHTML = `<img src="face.png" class="heart-img">`;


  // حجم وظيفي (نقطة أكثر للقلب الكبير)
  const size = Math.random() > 0.85 ? 110 : (Math.random() > 0.75 ? 90 : 75);

  heart.style.width = size + 'px';
  heart.style.height = size + 'px';
  heart.style.fontSize = (size * 0.46) + 'px';

  // موقع عشوائي داخل المنطقة
  const rect = gameArea.getBoundingClientRect();
  const maxX = Math.max(10, rect.width - size - 10);
  const maxY = Math.max(10, rect.height - size - 10);
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';

  // قيمة النقطة
  const points = size >= 78 ? 5 : (size >= 64 ? 3 : 1);
  heart.dataset.points = points;

  // ظهور وانتقال طفيف للأسفل مع اختفاء تلقائي
  gameArea.appendChild(heart);

  // اختفاء تلقائي بعد فترة قصيرة
  const life = 1600 + Math.random()*1200;
  const vanishTimeout = setTimeout(()=> {
    if(heart.parentElement) heart.remove();
  }, life);

  // عند الضغط على القلب
  heart.addEventListener('click', (e) => {
    if(!running) return;
    clearTimeout(vanishTimeout);
    const p = Number(heart.dataset.points) || 1;
    score += p;
    scoreEl.textContent = score;
    // تأثير صغير
    heart.style.transform = 'scale(1.2) rotate(-8deg)';
    heart.style.opacity = '0';
    setTimeout(()=> heart.remove(), 160);
    // كلما ارتفعت النقاط، يمكننا تقليل زمن الظهور لزيادة التحدي (غير ضروري لكن ممتع)
  });
}

// مسح كل القلوب الظاهرة
function removeAllHearts(){
  const hearts = Array.from(gameArea.querySelectorAll('.heart'));
  hearts.forEach(h => h.remove());
}

startBtn.addEventListener('click', startGame);
resetBestBtn.addEventListener('click', () => {
  localStorage.removeItem(BEST_KEY);
  bestEl.textContent = 0;
});

