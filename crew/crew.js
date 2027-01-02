(() => {
  const articles = [...document.querySelectorAll('article[id]')];
  const stories = [...document.querySelectorAll('article section[id]')];
  const byStory = new Map(stories.map(section => [section.id, section.closest('article')]));

  articles.forEach(article => {
    const content = article.querySelector(':scope > div');
    const firstSection = content.querySelector(':scope > section');
    if (firstSection) {
      firstSection.classList.add('is-story');
      const bio = document.createElement('div');
      bio.className = 'bio-copy';
      const bioNodes = [];
      for (let node = firstSection.previousElementSibling; node; node = node.previousElementSibling) bioNodes.unshift(node);
      bioNodes.forEach(node => bio.append(node));
      content.prepend(bio);
    }
    const tabs = document.createElement('nav');
    tabs.className = 'reader-tabs';
    tabs.setAttribute('aria-label', 'Character views');
    tabs.innerHTML = `<a href="#${article.id}" data-view="bio">${article.id[0].toUpperCase()+article.id.slice(1)}’s bio</a><a href="#${firstSection?.id || article.id}" data-view="story">Story</a>`;
    content.prepend(tabs);
  });

  function show() {
    const key = location.hash.slice(1);
    const article = byStory.get(key) || articles.find(item => item.id === key);
    document.querySelector('.cover').hidden = !!article;
    document.querySelector('.all-crew').hidden = !article;
    window.scrollTo(0,0);
    document.body.classList.add('reader-mode');
    articles.forEach(item => item.classList.toggle('is-active', item === article));
    if (!article) {
      document.title = 'Scientists & stories · Madcap Lab';
      return;
    }
    const story = byStory.has(key) ? key : null;
    article.dataset.view = story ? 'story' : 'bio';
    article.querySelectorAll('.reader-tabs a').forEach(link => {
      link.setAttribute('aria-current', link.dataset.view === article.dataset.view ? 'page' : 'false');
    });
    document.title = article.querySelector(story ? 'section h3' : 'h2').textContent + ' · Madcap Lab';
  }
  window.addEventListener('hashchange', show);
  show();
})();
