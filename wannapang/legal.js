// 언어 선택: 주소의 ?lang=ko|en, 전에 고른 언어, 기기 언어 순서로 정한다.
(function () {
  var KEY = 'wannapang-legal-lang';
  var root = document.documentElement;

  function valid(lang) {
    return lang === 'ko' || lang === 'en' ? lang : null;
  }

  function saved() {
    // 저장소를 막아 둔 브라우저에서는 접근만 해도 SecurityError가 난다.
    try { return valid(localStorage.getItem(KEY)); } catch (e) { if (e.name === 'SecurityError') return null; throw e; }
  }

  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { if (e.name !== 'SecurityError' && e.name !== 'QuotaExceededError') throw e; }
  }

  root.lang = valid(new URLSearchParams(location.search).get('lang')) || saved()
    || ((navigator.language || '').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en');

  document.addEventListener('DOMContentLoaded', function () {
    function updateTitle() {
      document.title = document.querySelector('main[lang="' + root.lang + '"]').dataset.title;
    }

    document.querySelectorAll('[data-lang]').forEach(function (button) {
      button.addEventListener('click', function () {
        root.lang = button.dataset.lang;
        save(root.lang);
        updateTitle();
        window.scrollTo(0, 0);
      });
    });
    updateTitle();
  });
})();
