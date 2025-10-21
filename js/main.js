const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

function setTheme(theme) {
	if (theme === 'dark') {
		body.setAttribute('data-theme', 'dark');
		themeIcon.className = 'fas fa-moon';
		localStorage.setItem('theme', 'dark');
	} else {
		body.removeAttribute('data-theme');
		themeIcon.className = 'fas fa-sun';
		localStorage.setItem('theme', 'light');
	}
}

const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
	const currentTheme =
		body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
	setTheme(currentTheme);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();
		document.querySelector(this.getAttribute('href')).scrollIntoView({
			behavior: 'smooth',
		});
	});
});
