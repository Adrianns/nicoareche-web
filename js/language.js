document.getElementById('languageSwitch').addEventListener('click', event => {
  const lang = event.currentTarget.lang;
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `nico_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  location.reload();
});
