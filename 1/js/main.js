// Interactive features for Khám Phá Nghề Nghiệp Tương Lai - Ngành Điều Dưỡng
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuBtn = document.getElementById('menuToggle');
  const navList = document.getElementById('navList');
  if (menuBtn && navList) {
    menuBtn.addEventListener('click', () => {
      navList.classList.toggle('show');
    });
  }

  // FAQ Accordion on tu-van.html
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
      const indicator = btn.querySelector('.faq-toggle');
      if (indicator) {
        indicator.textContent = item.classList.contains('open') ? '−' : '+';
      }
    });
  });

  // Self-Assessment Quiz on ban-than.html
  const quizForm = document.getElementById('nursingQuizForm');
  if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let score = 0;
      const selects = quizForm.querySelectorAll('select');
      selects.forEach((s) => {
        score += parseInt(s.value || '0', 10);
      });
      const maxScore = selects.length * 3;
      const percent = Math.round((score / maxScore) * 100);
      const output = document.getElementById('quizResult');

      // Update summary table cells dynamically if present
      const hobbyInput = document.getElementById('userHobby');
      const subjectInput = document.getElementById('userSubject');
      const strengthInput = document.getElementById('userStrength');
      if (hobbyInput && document.getElementById('tblHobby')) {
        document.getElementById('tblHobby').textContent = hobbyInput.value.trim() || 'Chăm sóc & hỗ trợ con người';
      }
      if (subjectInput && document.getElementById('tblSubject')) {
        document.getElementById('tblSubject').textContent = subjectInput.value.trim() || 'Sinh học, Hóa học, Toán';
      }
      if (strengthInput && document.getElementById('tblStrength')) {
        document.getElementById('tblStrength').textContent = strengthInput.value.trim() || 'Kiên nhẫn, cẩn thận, đồng cảm';
      }

      // Update visual suitability meter if present
      const meterFill = document.getElementById('suitabilityMeter');
      const meterText = document.getElementById('suitabilityPercent');
      if (meterFill) {
        meterFill.style.width = `${percent}%`;
      }
      if (meterText) {
        meterText.textContent = `${percent}%`;
      }

      let message = '';
      if (percent >= 80) {
        message = `<strong>Mức độ phù hợp: ${percent}% — Rất phù hợp với Ngành Điều Dưỡng!</strong><br>Bạn sở hữu lòng nhân ái, sự cẩn trọng và bản lĩnh vững vàng – những tố chất cốt lõi để trở thành một Điều dưỡng viên tận tâm và chuyên nghiệp.`;
      } else if (percent >= 55) {
        message = `<strong>Mức độ phù hợp: ${percent}% — Tiềm năng tốt với Ngành Điều Dưỡng!</strong><br>Bạn đã có nền tảng tích cực. Hãy trau dồi thêm kiến thức khối B00/A00 và rèn luyện kỹ năng giao tiếp, quản lý cảm xúc để tự tin theo đuổi ngành.`;
      } else {
        message = `<strong>Mức độ phù hợp: ${percent}% — Cần khám phá thêm!</strong><br>Ngành Điều dưỡng đòi hỏi sự kiên nhẫn cao và tinh thần thép trước áp lực. Bạn có thể tham khảo thêm ở trang <em>Góc tư vấn</em> để tìm định hướng phù hợp nhất với mình.`;
      }
      output.innerHTML = message;
      output.style.display = 'block';
      if (window.innerWidth <= 960) {
        const meterWrap = document.getElementById('suitabilityMeter')?.closest('.card-surface');
        if (meterWrap) {
          meterWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // Hot role master-detail preview on nghe-hot.html
  const roleItems = document.querySelectorAll('.hot-role-item');
  const roleDetailBox = document.getElementById('roleDetailBox');
  const roleDetailImg = document.getElementById('roleDetailImg');
  const roleDetailPanel = document.querySelector('.role-detail-panel');
  if (roleItems.length && roleDetailBox) {
    const renderRoleDetail = (item, shouldScroll = false) => {
      roleItems.forEach((el) => el.classList.remove('active'));
      item.classList.add('active');
      const title = item.getAttribute('data-title');
      const desc = item.getAttribute('data-desc');
      const income = item.getAttribute('data-income');
      const imgSrc = item.getAttribute('data-img');
      if (roleDetailImg && imgSrc) {
        roleDetailImg.src = imgSrc;
        roleDetailImg.alt = title;
      }
      roleDetailBox.innerHTML = `
        <span class="section-eyebrow" style="margin-bottom:8px;">Chi tiết vị trí nghề nghiệp</span>
        <h4 style="color:#0b2538; font-size:1.15rem; margin-bottom:8px;">${title}</h4>
        <p style="color:#364b60; font-size:0.94rem;">${desc}</p>
        <div class="income-pill">💰 Thu nhập tham khảo: ${income}</div>
      `;
      if (shouldScroll && window.innerWidth <= 960 && roleDetailPanel) {
        roleDetailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };

    roleItems.forEach((item) => {
      item.addEventListener('click', () => renderRoleDetail(item, true));
    });

    // Show first item immediately by default
    renderRoleDetail(roleItems[0], false);
  }

  // Consultation Form on tu-van.html
  const consultForm = document.getElementById('consultForm');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const favJob = document.getElementById('favJob').value.trim();
      const group = document.getElementById('interestGroup').value;
      const reason = document.getElementById('reasonText').value.trim();
      const box = document.getElementById('consultResult');

      box.innerHTML = `
        <strong>✅ Đã ghi nhận thông tin tư vấn của bạn ${name}!</strong><br>
        • <strong>Chuyên hướng quan tâm:</strong> ${group || 'Ngành Điều Dưỡng'} (${favJob || 'Điều dưỡng viên'})<br>
        • <strong>Nội dung chia sẻ:</strong> ${reason || 'Tìm hiểu lộ trình học tập và cơ hội nghề nghiệp ngành Điều dưỡng.'}<br>
        • <strong>Gợi ý nhanh từ Ban tư vấn:</strong> Bạn nên tập trung ôn luyện tổ hợp <strong>B00 (Toán - Hóa - Sinh)</strong> hoặc <strong>D07 (Toán - Hóa - Anh)</strong>, đồng thời tham khảo trang <em>Con đường học tập</em> để chọn bậc Đại học hoặc Cao đẳng phù hợp.
      `;
      box.style.display = 'block';
      consultForm.reset();
    });
  }
});
