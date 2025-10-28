window.addEventListener('load', () => {
  
  const bars = document.querySelectorAll('.progress-bar');

  
  bars.forEach(bar => {
    const finalWidth = bar.getAttribute('data-width');

    bar.style.width = finalWidth;

    bar.textContent = finalWidth;
  });
});
