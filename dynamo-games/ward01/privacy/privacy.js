// Store listings and earlier app versions all point to the English entry URL.
// Only choose from the policy links on this page. Direct translations work offline.
const languages = document.querySelectorAll('.languages a')
if (document.documentElement.lang === 'en') {
  const choice = new URLSearchParams(location.search).get('lang') || navigator.language
  const language = choice.toLowerCase().split(/[-_]/)[0]
  const match = [...languages].find(a => a.lang.split('-')[0] === language)
  if (match && match.lang !== 'en') location.replace(match.href + location.hash)
}

// Keep the reader on the same topic when switching languages.
function updatePolicyLinks() {
  for (const link of languages) link.hash = location.hash
}
window.addEventListener('hashchange', updatePolicyLinks)
updatePolicyLinks()
