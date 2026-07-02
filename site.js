const languageButtons = document.querySelectorAll('[data-language]');
const localizedElements = document.querySelectorAll('[data-zh][data-en]');

function setLanguage(language) {
  const nextLanguage = language === 'en' ? 'en' : 'zh';
  document.documentElement.lang = nextLanguage === 'zh' ? 'zh-CN' : 'en';
  localizedElements.forEach((element) => {
    element.textContent = element.dataset[nextLanguage];
  });
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === nextLanguage));
  });
  window.localStorage.setItem('sproutlight-site-language', nextLanguage);
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

const savedLanguage = window.localStorage.getItem('sproutlight-site-language');
setLanguage(savedLanguage || (navigator.language.startsWith('zh') ? 'zh' : 'en'));
