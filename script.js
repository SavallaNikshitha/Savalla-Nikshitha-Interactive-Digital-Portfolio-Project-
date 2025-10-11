// Navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));

// Dark/Light Mode
const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  darkModeToggle.textContent = document.body.classList.contains('light') ? 'Switch to Dark Mode' : 'Switch to Light Mode';
});

// Fade-in on scroll
const listItems = document.querySelectorAll('.list-item');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('show');
  });
},{threshold:0.2});
listItems.forEach(item=>observer.observe(item));

// FAQ toggle
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const ans = item.querySelector('.faq-answer');
    ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
  });
});

// FAQ submission to email
document.getElementById('faqSubmit').addEventListener('click', () => {
  const faqInput = document.getElementById('faqInput').value.trim();
  if(faqInput){
    window.location.href = `mailto:savallanikshitha@gmail.com?subject=FAQ Query&body=${encodeURIComponent(faqInput)}`;
    document.getElementById('faqInput').value = '';
    alert('Your query has been opened in your email client.');
  }
});

// Upload and persist images in localStorage
function setupUpload(inputId, imgId, storageKey){
  const input = document.getElementById(inputId);
  const img = document.getElementById(imgId);
  const saved = localStorage.getItem(storageKey);
  if(saved){
    img.src = saved;
    input.style.display = 'none';
  }
  input.addEventListener('change', ()=>{
    const file = input.files[0];
    if(file){
      const reader = new FileReader();
      reader.onload = e=>{
        img.src = e.target.result;
        localStorage.setItem(storageKey, e.target.result);
        input.style.display = 'none';
      };
      reader.readAsDataURL(file);
    }
  });
}

// Initialize uploads for profile and certificates
setupUpload('uploadProfile','profilePreview','profileImage');
setupUpload('uploadExp1','exp1Preview','exp1Image');
setupUpload('uploadExp2','exp2Preview','exp2Image');
setupUpload('uploadExp3','exp3Preview','exp3Image');