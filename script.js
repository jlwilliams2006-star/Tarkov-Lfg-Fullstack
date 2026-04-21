document.addEventListener('DOMContentLoaded', () => {

    const profileForm = document.getElementById('profile-form');
    const profileDisplay = document.getElementById('profile-display');

    const APIBASEURL = 'http://localhost:5000/api';

    async function loadProfile() {
        try {
            const response = await fetch(`${APIBASEURL}/profile/me`);
            const profile = await response.json();

            if (response.ok) {
                document.getElementById('display-username').textContent = profile.username;
                document.getElementById('display-level').textContent = profile.level;
                document.getElementById('display-survivalRate').textContent = profile.survivalRate + "%";
                document.getElementById('display-gun').textContent = profile.favoriteGun;

                profileDisplay.classList.remove('hidden');
            }

        } catch (err) {
            console.error(err);
        }
    }

    async function saveProfile(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const level = document.getElementById('level').value;
        const survivalRate = document.getElementById('survivalRate').value;
        const favoriteGun = document.getElementById('favoriteGun').value;

        try {
            const response = await fetch(`${APIBASEURL}/profile`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, level, survivalRate, favoriteGun })
            });

            const result = await response.json();

            if (response.ok) {
                alert(`Profile saved for ${username}`);
                loadProfile();
            } else {
                alert(result.message);
            }

        } catch (err) {
            console.error(err);
        }
    }

    profileForm.addEventListener('submit', saveProfile);

    loadProfile();
});

