const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ ข้อความจดหมาย
const MESSAGE = `
ขอบคุณนะที่เค้ามาทำให้ชีวิตพี่มีความหมายมากขึ้น หนูเป็นสิ่งดีๆอีกอย่างในชีวิตพี่ตอนนี้เลยน๊า
หนูรู้ไหมพี่ตกหลุมรักหนูวันที่ไม่อยากรักใครแล้วเลยนะ พอเปิดใจดูก็ได้รู้ว่ามันดีมากๆเลยละ
หนูเป็นเซฟโซนของพี่เลยนะเจอเรื่องแย่ๆมาทั้งวันแค่ได้คุยกับหนู ความรู้สึกแย่ๆก็หาย มีความสุขมากๆ
พี่รักหนูนะคะรักมากพอที่พร้อมจะเข้าใจหนูไม่ว่าจะเรื่องอะไร รักแบบไม่อยากให้เครียด ไม่อยากให้เศร้า
ไม่อยากให้เจ็บปวด อยากให้เจอแต่สิ่งดีๆ ขอให้ทุกคนบนโลกใจดีกับแฟนของพี่นะคะ พี่จะคอยอยู่ข้างๆหนูตรงนี้ 
ในวันที่ช่วยอะไรไม่ได้ก็จะคอยนั่งเงียบๆข้างๆหนู สุขสันต์วันครบรอบ 1เดือน ให้เป็นวันที่เรื่องของเราดำเนินต่อไปแบบนี้นานๆนะคะ 😋💗
`;

// 🔓 เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ❌ ปิด modal
function closeModal(){
  modalBackdrop.style.display = "none";
}

// ===== EVENTS =====
if(openLetter){
  openLetter.addEventListener("click", openModal);
}

if(readBtn){
  readBtn.addEventListener("click", openModal);
}

if(closeBtn){
  closeBtn.addEventListener("click", closeModal);
}

// กดพื้นหลังเพื่อปิด
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop){
    closeModal();
  }
});
