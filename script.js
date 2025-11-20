const jokeBtn = document.getElementById('jokeBtn');
const setupEl = document.getElementById('setup');
const punchlineEl = document.getElementById('punchline');
jokeBtn.addEventListener('click', () => {
    fetch('https://official-joke-api.appspot.com/random_joke')
        .then(response => response.json())
        .then(data => {
            setupEl.textContent = "Setup : " + data.setup;
            punchlineEl.textContent = "Punchline : " + data.punchline;
        })
        .catch(error => {
            setupEl.textContent = 'Oops! Something went wrong.';
            punchlineEl.textContent = '';
            console.error('Error fetching joke:', error);
        });
});