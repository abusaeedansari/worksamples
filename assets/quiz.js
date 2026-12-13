const quiz = document.querySelector('#sample-quiz');
const feedback = document.querySelector('#quiz-feedback');

const responses = {
  sort: 'Sorting changes the order of the rows. It keeps the Music and Science rows visible.',
  filter: 'Correct. Filtering for Art shows only the rows where the Club value is Art.',
  hide: 'Hiding a column removes it from view. It leaves all the rows visible.'
};

quiz.hidden = false;
quiz.addEventListener('submit', (event) => {
  event.preventDefault();
  const answer = new FormData(quiz).get('answer');
  if (!Object.hasOwn(responses, answer)) return;

  feedback.hidden = false;
  feedback.dataset.result = answer === 'filter' ? 'correct' : 'retry';
  feedback.textContent = responses[answer];
});
