
const form = document.querySelector('#idea-form');
const emptyState = document.querySelector('#empty-state');
const results = document.querySelector('#results');
const copyButton = document.querySelector('#copy-button');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const brand = document.querySelector('#brand').value.trim();
  const product = document.querySelector('#product').value.trim();
  const audience = document.querySelector('#audience').value;
  const tone = document.querySelector('#tone').value;
  const goal = document.querySelector('#goal').value;

  if (!brand || !product) return;

  const campaignTitle = `${brand}: ${product} için yeni bir bakış`;

  const campaignDescription =
    `${campaignTitle}. Kampanyanın odağında ${audience.toLowerCase()} var. ` +
    `${tone} bir anlatımla ${goal.toLowerCase()} hedefleniyor. ` +
    `Ürünün günlük hayattaki faydasını gösteren kısa, akılda kalıcı görseller ve dikey videolar kullanılabilir.`;

  const ideas = [
    `“Bir gün, bir ${product}” temalı 15 saniyelik dikey video.`,
    `${audience} için hazırlanmış üç faydayı anlatan kaydırmalı gönderi.`,
    `Ürünü gerçek kullanım anında gösteren kısa müşteri deneyimi videosu.`
  ];

  const caption =
    `${brand} ile tanışma zamanı. ✨\n\n${product} deneyimini keşfet; ` +
    `gününün ritmine kendi dokunuşunu kat.\n\nDaha fazlası için bizi takip et.`;

  document.querySelector('#campaign-title').textContent = campaignTitle;
  document.querySelector('#campaign-description').textContent = campaignDescription;

  const list = document.querySelector('#content-ideas');
  list.replaceChildren();

  ideas.forEach((idea) => {
    const item = document.createElement('li');
    item.textContent = idea;
    list.appendChild(item);
  });

  document.querySelector('#caption').textContent = caption;

  emptyState.hidden = true;
  results.hidden = false;
});

copyButton.addEventListener('click', async () => {
  const text = [
    document.querySelector('#campaign-title').textContent,
    document.querySelector('#campaign-description').textContent,
    ...Array.from(document.querySelectorAll('#content-ideas li'))
      .map((item, index) => `${index + 1}. ${item.textContent}`),
    document.querySelector('#caption').textContent
  ].join('\n\n');

  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = 'Kopyalandı ✓';

    setTimeout(() => {
      copyButton.textContent = 'Sonuçları kopyala';
    }, 1800);
  } catch {
    copyButton.textContent = 'Kopyalama desteklenmiyor';
  }
});
