// ==================== LIVE PREVIEW UPDATER ====================
function updatePreview() {
  // Basic Info
  document.getElementById('prev-name').textContent = 
    document.getElementById('name').value || "Your Name";

  document.getElementById('prev-title').textContent = 
    document.getElementById('title').value || "Your Job Title";

  const email = document.getElementById('email').value || "";
  const phone = document.getElementById('phone').value || "";
  const location = document.getElementById('location').value || "";
  document.getElementById('prev-contact').innerHTML = 
    `${email} • ${phone} • ${location}`;

  // Profile
  document.getElementById('prev-profile').textContent = 
    document.getElementById('profile').value || "Your profile summary will appear here...";

  // Education (multi-line)
  const eduText = document.getElementById('education').value;
  document.getElementById('prev-education').innerHTML = 
    eduText ? eduText.replace(/\n/g, '<br>') : "Education details will appear here...";

  // Projects (multi-line)
  const projText = document.getElementById('projects').value;
  document.getElementById('prev-projects').innerHTML = 
    projText ? projText.replace(/\n/g, '<br><br>') : "Projects will appear here...";

  // Technical Skills
  const techText = document.getElementById('techSkills').value;
  document.getElementById('prev-techSkills').innerHTML = 
    techText ? createSkillTags(techText) : "Technical skills will appear here...";

  // Soft Skills
  const softText = document.getElementById('softSkills').value;
  document.getElementById('prev-softSkills').innerHTML = 
    softText ? createSkillTags(softText) : "Soft skills will appear here...";

  // Certifications (multi-line)
  const certText = document.getElementById('certifications').value;
  document.getElementById('prev-certifications').innerHTML = 
    certText ? certText.replace(/\n/g, '<br>') : "Certifications will appear here...";

  // Publications
  document.getElementById('prev-publications').textContent = 
    document.getElementById('publications').value || "Publications will appear here...";

  // Languages
  const langText = document.getElementById('languages').value;
  document.getElementById('prev-languages').innerHTML = 
    langText ? createSkillTags(langText) : "Languages will appear here...";

  // Links
  const github = document.getElementById('github').value;
  const linkedin = document.getElementById('linkedin').value;
  let linksHTML = '';
  if (github) linksHTML += `GitHub: <a href="${github}" target="_blank">${github}</a><br>`;
  if (linkedin) linksHTML += `LinkedIn: <a href="${linkedin}" target="_blank">${linkedin}</a>`;
  document.getElementById('prev-links').innerHTML = 
    linksHTML || "Links will appear here...";
}

// Helper function to create nice skill tags
function createSkillTags(text) {
  return text.split(',').map(item => {
    return `<span class="skill-tag">${item.trim()}</span>`;
  }).join('');
}

// ==================== DOWNLOAD PDF ====================
function downloadPDF() {
  if (!document.getElementById('name').value.trim()) {
    alert("⚠️ Please enter your Name before downloading!");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('p', 'pt', 'a4');

  const preview = document.getElementById('resume-preview');

  doc.html(preview, {
    callback: function (doc) {
      doc.save("My_Resume.pdf");
    },
    x: 40,
    y: 40,
    width: 520,
    windowWidth: 800
  });

  alert("🎉 PDF Downloaded Successfully!");
}

// ==================== AI SUGGESTIONS (Optional) ====================
function suggestWithAI() {
  const profileBox = document.getElementById('profile');
  profileBox.value = "Information Technology student with strong foundation in Python, SQL, and IoT. Passionate about building real-world applications and eager to contribute to innovative tech solutions.";
  updatePreview();
  alert("✨ AI Suggestion Applied in Profile!");
}

// Auto update preview when page loads
window.onload = updatePreview;