(() => {
  const dialog = document.querySelector('.image-preview');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const previewImage = dialog.querySelector('.preview-image');
  const title = dialog.querySelector('.preview-title');
  const count = dialog.querySelector('.preview-count');
  const closeButton = dialog.querySelector('.preview-close');
  const previousButton = dialog.querySelector('.preview-previous');
  const nextButton = dialog.querySelector('.preview-next');
  let images = [];
  let currentIndex = 0;
  let trigger = null;

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    const button = images[currentIndex];
    const image = button.querySelector('img');
    previewImage.src = image.currentSrc || image.src;
    previewImage.alt = image.alt;
    title.textContent = button.dataset.title || image.alt;
    const hasMultiple = images.length > 1;
    previousButton.hidden = !hasMultiple;
    nextButton.hidden = !hasMultiple;
    count.textContent = hasMultiple ? `${currentIndex + 1} of ${images.length}` : '';
  };

  document.querySelectorAll('[data-project-image]').forEach((button) => {
    button.addEventListener('click', () => {
      trigger = button;
      const project = button.dataset.project;
      images = Array.from(document.querySelectorAll('[data-project-image]'))
        .filter((item) => item.dataset.project === project);
      showImage(images.indexOf(button));
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => showImage(currentIndex - 1));
  nextButton.addEventListener('click', () => showImage(currentIndex + 1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    previewImage.removeAttribute('src');
    if (trigger?.isConnected) trigger.focus();
  });
  dialog.addEventListener('keydown', (event) => {
    if (!dialog.open || images.length < 2) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showImage(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(currentIndex + 1);
    }
  });
})();
