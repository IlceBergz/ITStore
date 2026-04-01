// ============================================
// IT Store — Rule-Based Chatbot Logic
// ============================================

let isChatbotOpen = false;
let isTyping = false;

function toggleChatbot() {
  const windowEl = document.getElementById('chatbot-window');
  isChatbotOpen = !isChatbotOpen;
  
  if (isChatbotOpen) {
    windowEl.classList.add('active');
    setTimeout(() => {
      document.getElementById('chat-input-field').focus();
    }, 300);
  } else {
    windowEl.classList.remove('active');
  }
}

function sendChatMessage() {
  const inputEl = document.getElementById('chat-input-field');
  const text = inputEl.value.trim();
  
  if (!text || isTyping) return;
  
  // Show user message
  addChatBubble(text, 'user');
  inputEl.value = '';
  
  // Show bot typing indicator
  showBotTyping();
  
  // Simulate network delay before bot responds
  setTimeout(() => {
    processBotResponse(text);
  }, Math.random() * 800 + 800); // 800-1600ms delay
}

function addChatBubble(content, sender, isHTML = false) {
  const messagesEl = document.getElementById('chatbot-messages');
  
  // Remove typing indicator if it exists
  const typingIndicator = document.getElementById('bot-typing-indicator');
  if (typingIndicator) {
    typingIndicator.remove();
    isTyping = false;
  }
  
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  
  if (isHTML) {
    bubble.innerHTML = content;
  } else {
    bubble.textContent = content; // prevents XSS
  }
  
  messagesEl.appendChild(bubble);
  
  // Scroll to bottom
  messagesEl.scrollTo({
    top: messagesEl.scrollHeight,
    behavior: 'smooth'
  });
}

function showBotTyping() {
  isTyping = true;
  const messagesEl = document.getElementById('chatbot-messages');
  
  const typingDiv = document.createElement('div');
  typingDiv.id = 'bot-typing-indicator';
  typingDiv.className = 'typing-indicator';
  typingDiv.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;
  
  messagesEl.appendChild(typingDiv);
  messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: 'smooth' });
}

function processBotResponse(query) {
  const lowerQuery = query.toLowerCase();
  
  // 1. Shipping & Payment Questions
  if (lowerQuery.includes('ส่ง') || lowerQuery.includes('กี่วัน') || lowerQuery.includes('ค่าส่ง')) {
    addChatBubble(`เรามีบริการจัดส่งฟรีทั่วประเทศเมื่อสั่งซื้อครบ 2,000 บาทครับ! 🚚<br>ปกติใช้เวลาจัดส่ง 1-3 วันทำการครับ มีคำถามอื่นเพิ่มเติมไหมครับ?`, 'bot', true);
    return;
  }
  
  if (lowerQuery.includes('จ่ายเงิน') || lowerQuery.includes('ชำระเงิน') || lowerQuery.includes('บัญชี') || lowerQuery.includes('โอน')) {
    addChatBubble(`ทางร้านรองรับการชำระเงิน 3 ช่องทางครับ:<br>1. บัตรเครดิต/เดบิต<br>2. PromptPay (QR Code)<br>3. โอนเงินผ่านธนาคาร<br><br>คุณลูกค้าสามารถระบุตอนกดยืนยันคำสั่งซื้อได้เลยครับ`, 'bot', true);
    return;
  }
  
  // 2. Product Recommendations (Rule-based parsing)
  if (lowerQuery.includes('แนะนำ') || lowerQuery.includes('อยากได้') || lowerQuery.includes('หา') || lowerQuery.includes('มี')) {
    let categorySearch = null;
    let fallbackText = "สนใจสินค้าประเภทไหนครับ ให้ผมแนะนำเป็น หมวดหน้าจอ, แล็ปท็อป, หรือ อุปกรณ์เสริม ดีครับ?";
    
    if (lowerQuery.includes('จอ') || lowerQuery.includes('monitor')) {
      categorySearch = 'monitors';
    } else if (lowerQuery.includes('คอม') || lowerQuery.includes('โน๊ตบุ๊ค') || lowerQuery.includes('laptop')) {
      categorySearch = 'laptops';
    } else if (lowerQuery.includes('เมาส์') || lowerQuery.includes('คีย์บอร์ด') || lowerQuery.includes('mouse') || lowerQuery.includes('keyboard')) {
      categorySearch = 'peripherals';
    } else if (lowerQuery.includes('หูฟัง') || lowerQuery.includes('accessories')) {
      categorySearch = 'accessories';
    } else if (lowerQuery.includes('ซีพียู') || lowerQuery.includes('การ์ดจอ') || lowerQuery.includes('cpu') || lowerQuery.includes('gpu')) {
      categorySearch = 'components';
    }
    
    if (categorySearch) {
      // Find top 2 products in this category
      const recommendations = window.PRODUCTS 
        ? window.PRODUCTS.filter(p => p.category === categorySearch).slice(0, 2)
        : [];
        
      if (recommendations.length > 0) {
        let htmlResponse = `นี่คือสินค้าแนะนำในหมวดหมู่ที่คุณสนใจครับ:`;
        recommendations.forEach(product => {
          htmlResponse += `
            <div class="chat-product-card" onclick="toggleChatbot(); navigateTo('product', ${product.id});">
              <img src="${product.image}" alt="${product.name}">
              <div class="chat-product-info">
                <div class="chat-product-name">${product.name}</div>
                <div class="chat-product-price">${formatPrice(product.price)}</div>
              </div>
            </div>
          `;
        });
        addChatBubble(htmlResponse, 'bot', true);
      } else {
        addChatBubble(`ขออภัยครับ ตอนนี้สินค้าหมวดนี้สต็อกกำลังขาดชั่วคราว ลองดูเป็นหมวดหมู่อื่นไหมครับ?`, 'bot', false);
      }
    } else {
      addChatBubble(fallbackText, 'bot', false);
    }
    return;
  }
  
  if (lowerQuery.includes('ขอบคุณ') || lowerQuery.includes('ค้าบ') || lowerQuery.includes('ครับ') || lowerQuery.includes('ค่ะ')) {
    addChatBubble(`ยินดีให้บริการครับ! 🙏 มีปัญหาอะไรทักมาสอบถามได้ตลอดเลยนะครับ`, 'bot', false);
    return;
  }

  // 3. Fallback
  addChatBubble(`ขออภัยครับ ผมอาจจะยังไม่เข้าใจคำถามนี้ทั้งหมด 😅<br>คุณลูกค้าสามารถพิมพ์สอบถามเป็นคีย์เวิร์ดเช่น: <br>• "แนะนำหน้าจอ"<br>• "ค่าจัดส่ง"<br>• "วิธีการชำระเงิน"<br>ผมจะตอบให้ทันทีเลยครับ!`, 'bot', true);
}
