const districtsData = {
  secret: {
    title: 'หอคอยความลับแห่งพิจิก',
    desc: 'หอคอยโบราณที่เก็บเรื่องลับและปกป้องจิตใจของผู้ที่มีความรู้สึกลึกซึ้ง',
    tag: 'เก็บงำความลึก',
    icon: '🔒',
    guardian: 'เลดี้ นิเวียร่า',
    vibe: 'ความเป็นส่วนตัว 100%',
    features: [
      'ห้องนิรภัยใต้ดินที่เก็บความรู้สึกไม่ให้ใครเห็น',
      'ม่านหมอกอาคมปิดบังผู้เข้ามาโดยไม่ขออนุญาต',
      'ผู้คุมทางเข้าตรวจตราทุกการเคลื่อนไหว'
    ]
  },
  will: {
    title: 'จัตุรัสนักสู้',
    desc: 'ลานประลองแห่งแรงปรารถนา ที่ชาวพิจิกมาพิสูจน์ความมุ่งมั่นและศรัทธาในตัวเอง',
    tag: 'พลังมุ่งมั่น',
    icon: '⚔️',
    guardian: 'ผู้กองอารอน',
    vibe: 'พลังขับเคลื่อนสูง',
    features: [
      'เสาทดสอบความอดทนและความกล้าหาญ',
      'สนามฝึกฝนผู้ที่ไม่ยอมแพ้',
      'ประติมากรรมแห่งความท้าทายและชัยชนะ'
    ]
  },
  water: {
    title: 'อ่าวน้ำวน',
    desc: 'ท่าเรือทางอารมณ์ที่เปี่ยมไปด้วยความรู้สึกลึกและพลังน้ำวนที่ไม่มีใครเข้าใจง่าย',
    tag: 'อารมณ์ลึกซึ้ง',
    icon: '💧',
    guardian: 'ไซเรน เซเลนา',
    vibe: 'พลังอารมณ์ท่วมท้น',
    features: [
      'อ่าวน้ำวนที่พัดพาความรู้สึกเข้าออก',
      'กำแพงน้ำป้องกันความทรงจำอันเปราะบาง',
      'ศาลาน้ำเงียบที่ซ่อนความลับของหัวใจ'
    ]
  },
  change: {
    title: 'วิหารพลูโต',
    desc: 'วิหารแห่งการเกิดใหม่และการเปลี่ยนแปลง เมื่อพิจิกผ่านไฟ เราจะเกิดใหม่จากเถ้าถ่าน',
    tag: 'พลังการเปลี่ยนแปลง',
    icon: '🪐',
    guardian: 'นักบวชแซนเดอร์',
    vibe: 'การฟื้นฟู 100%',
    features: [
      'บ่อน้ำผุดแห่งการปล่อยวางและเยียวยา',
      'แท่นนกฟีนิกซ์ฟื้นคืนชีพ',
      'หอดูดาวพลูโตสำหรับการเห็นวิสัยทัศน์ใหม่'
    ]
  }
};

let currentScore = 0;
let hiddenOrb = Math.floor(Math.random() * 3) + 1;

function selectDistrict(id) {
  document.querySelectorAll('.district-button').forEach(button => {
    button.classList.toggle('active', button.id === `btn-${id}`);
  });

  const data = districtsData[id] || districtsData.secret;
  document.getElementById('district-icon').textContent = data.icon;
  document.getElementById('district-title').textContent = data.title;
  document.getElementById('district-desc').textContent = data.desc;
  document.getElementById('district-tag').textContent = data.tag;
  document.getElementById('district-guardian').textContent = data.guardian;
  document.getElementById('district-vibe').textContent = data.vibe;

  const list = document.getElementById('district-features');
  list.innerHTML = '';
  data.features.forEach(feature => {
    const item = document.createElement('li');
    item.innerHTML = `<span>•</span> ${feature}`;
    list.appendChild(item);
  });
}

function playIntuition(orbId) {
  const message = document.getElementById('game-message');
  const scoreEl = document.getElementById('score-val');
  if (orbId === hiddenOrb) {
    currentScore += 100;
    message.textContent = '🟣 ถูกต้อง! คุณเจออัญมณีพลูโตแล้ว ความสัญชาตญาณพิจิกของคุณแข็งแกร่งมาก!';
    message.style.color = '#7dd3fc';
  } else {
    message.textContent = `🔮 ผิดแล้ว... อัญมณีอยู่ที่ลูกแก้วหมายเลข ${hiddenOrb} ครั้งหน้าอย่าลืมเชื่อสัญชาตญาณของตัวเอง`; 
    message.style.color = '#fda4af';
  }
  scoreEl.textContent = currentScore;
  hiddenOrb = Math.floor(Math.random() * 3) + 1;
}

function resetGame() {
  currentScore = 0;
  hiddenOrb = Math.floor(Math.random() * 3) + 1;
  document.getElementById('score-val').textContent = currentScore;
  const message = document.getElementById('game-message');
  message.textContent = 'เลือกลูกแก้วเพื่อเริ่มทดสอบสัญชาตญาณ';
  message.style.color = '#f8f8ff';
}

function addChatBubble(text, source = 'ai') {
  const chatHistory = document.getElementById('chat-history');
  const container = document.createElement('div');
  container.className = source === 'user' ? 'chat-message user-message' : 'chat-message ai-message';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  container.appendChild(bubble);
  chatHistory.appendChild(container);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

const cannedAnswers = [
  'ชาวพิจิกเป็นคนลึกลับลึกซึ้ง พวกเขาสามารถอ่านอารมณ์ของคนอื่นได้อย่างเฉียบคม',
  'เมื่อพิจิกรักแล้วจะรักอย่างสุดใจ แต่หากถูกทรยศก็อาจเก็บความแค้นได้ยาวนาน',
  'พิจิกมีความสามารถพิเศษในการพลิกสถานการณ์ด้วยพลังการเปลี่ยนแปลงและความอดทน',
  'ความสัมพันธ์ที่ดีกับชาวพิจิกต้องออกจากความจริงใจและความซื่อสัตย์เป็นอันดับแรก'
];

function setQuickQuestion(question) {
  const input = document.getElementById('chat-input');
  input.value = question;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  addChatBubble(text, 'user');
  input.value = '';

  const answer = cannedAnswers[Math.floor(Math.random() * cannedAnswers.length)];
  setTimeout(() => addChatBubble(answer, 'ai'), 400);
}

function setImageIdea(idea) {
  document.getElementById('image-prompt').value = idea;
}

function generateImage() {
  const prompt = document.getElementById('image-prompt').value.trim();
  const placeholder = document.getElementById('image-placeholder');
  if (!prompt) {
    placeholder.textContent = 'กรุณาป้อนคำสั่งเพื่อสร้างภาพจำลอง';
    return;
  }

  placeholder.innerHTML = `<p>🖼️ สร้างภาพจำลอง: ${prompt}</p><p class="offline-note">นี่คือภาพจำลองที่สร้างขึ้นในเครื่อง โดยไม่ต้องเชื่อมต่ออินเทอร์เน็ต</p>`;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

window.addEventListener('DOMContentLoaded', () => {
  selectDistrict('secret');
  resetGame();
  addChatBubble('ยินดีต้อนรับสู่ Scorpio Metropolis! ถามคำถามเกี่ยวกับพิจิกได้เลย', 'ai');
});
