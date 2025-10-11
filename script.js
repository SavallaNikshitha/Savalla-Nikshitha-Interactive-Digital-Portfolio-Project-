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