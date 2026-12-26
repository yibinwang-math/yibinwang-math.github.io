// Keep the solution and verdict inside each native disclosure.
;(() => {
  const button = document.getElementById('toggle-answers')
  const answers = Array.from(document.querySelectorAll('article details.proof'))
  const expanded = () => answers.every(d => d.open)
  const update = () => {
    button.textContent = expanded() ? 'Collapse all solutions' : 'Expand all solutions'
  }
  button.hidden = false
  button.addEventListener('click', () => {
    const open = !expanded()
    for (const answer of answers) answer.open = open
    update()
  })
  document.querySelector('article').addEventListener('toggle', update, true)
  update()
})()
