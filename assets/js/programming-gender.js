(() => {
  const viewer = document.querySelector('[data-programming-gender-viewer]');
  if (!viewer) return;

  const groupSelect = viewer.querySelector('[data-role="group"]');
  const yearSelect = viewer.querySelector('[data-role="year"]');
  const image = viewer.querySelector('[data-role="image"]');
  const fullSizeLink = viewer.querySelector('[data-role="full-size"]');
  const labels = {
    'cis-men': 'cis men',
    'cis-women': 'cis women',
    'trans-women': 'trans women',
    'trans-men': 'trans men',
  };

  function updateChart() {
    const group = groupSelect.value;
    const year = yearSelect.value;
    const url = `${viewer.dataset.imageRoot}/${year}/${group}-graph.png`;
    image.src = url;
    image.alt = `Point-and-error-bar chart showing the estimated share of ${labels[group]} among users of each programming language in ${year}, ordered from highest to lowest, with 94 percent credible intervals.`;
    fullSizeLink.href = url;
  }

  groupSelect.disabled = false;
  yearSelect.disabled = false;
  groupSelect.addEventListener('change', updateChart);
  yearSelect.addEventListener('change', updateChart);
})();
