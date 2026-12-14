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
  // Highest two point estimates in each chart, in the order of the survey tables.
  const leaders = {
    'cis-men': {
      2017: 'Dart (96.0%) and Rust (95.7%)',
      2018: 'F# (96.1%) and Delphi/Object Pascal (95.9%)',
      2019: 'Rust (95.2%) and Go (95.1%)',
      2020: 'Rust (96.4%) and Dart (95.5%)',
      2021: 'Rust (96.6%) and Go (96.4%)',
      2022: 'Delphi (97.8%) and F# (96.5%)',
    },
    'cis-women': {
      2017: 'R (13.6%) and Matlab (10.9%)',
      2018: 'R (9.6%) and Matlab (7.9%)',
      2019: 'R (11.1%) and Ruby (9.0%)',
      2020: 'R (12.5%) and Ruby (8.9%)',
      2021: 'R (8.2%) and Matlab (7.6%)',
      2022: 'SAS (8.1%) and APL (7.4%)',
    },
    'trans-women': {
      2017: 'Erlang (1.2%) and Rust (1.1%)',
      2018: 'Rust (1.2%) and Erlang (1.1%)',
      2019: 'Rust (1.9%) and WebAssembly (1.7%)',
      2020: 'Rust (1.7%) and Haskell (1.2%)',
      2021: 'APL (4.1%) and Haskell (2.5%)',
      2022: 'APL (4.2%) and Crystal (2.9%)',
    },
    'trans-men': {
      2017: 'Hack (0.9%) and Elixir (0.8%)',
      2018: 'OCaml (0.8%) and Hack (0.6%)',
      2019: 'WebAssembly (3.0%) and Erlang (2.4%)',
      2020: 'Julia (1.2%) and Assembly (0.7%)',
      2021: 'APL (7.3%) and Crystal (2.2%)',
      2022: 'APL (6.2%) and SAS (2.0%)',
    },
  };

  function updateChart() {
    const group = groupSelect.value;
    const year = yearSelect.value;
    const url = `${viewer.dataset.imageRoot}/${year}/${group}-graph.png`;
    image.src = url;
    image.alt = `Estimated share of ${labels[group]} among users of each language in ${year}. ${leaders[group][year]} rank highest. Bars show 94% credible intervals.`;
    fullSizeLink.href = url;
  }

  groupSelect.disabled = false;
  yearSelect.disabled = false;
  groupSelect.addEventListener('change', updateChart);
  yearSelect.addEventListener('change', updateChart);
})();
