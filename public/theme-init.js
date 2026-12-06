// Apply the saved preference before styles paint; storage access is optional.
;(() => {
  let theme = 'dark'
  try {
    const saved = localStorage.getItem('nca-portfolio-theme')
    if (saved === 'light' || saved === 'dark') theme = saved
  } catch {
    /* Use the default when browser storage is unavailable. */
  }
  document.documentElement.dataset.theme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#252830' : '#e8ebf0')
})()
