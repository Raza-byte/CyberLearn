// theme.js
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  
  // Check local storage for theme preference
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    if(themeToggle) themeToggle.textContent = '🌙 Dark Mode';
  }

  if(themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      
      let theme = 'dark';
      if (document.body.classList.contains('light-theme')) {
        theme = 'light';
        themeToggle.textContent = '🌙 Dark Mode';
      } else {
        themeToggle.textContent = '☀️ Light Mode';
      }
      
      localStorage.setItem('theme', theme);
    });
  }
});
