const fetch = require('node-fetch');

async function getUserGit(username) {
    const userUrl = `https://api.github.com/users/${username}`;
    const reposUrl = `https://api.github.com/users/${username}/repos`;

    const options = {
        headers: {
            'User-Agent': 'Detyra-3-App'
        }
    };

    try {
        const response = await fetch(userUrl, options);
        
        if (!response.ok) {
            throw new Error(`Status: ${response.status} (${response.statusText})`);
        }

        const userData = await response.json();
        
        const reposResponse = await fetch(reposUrl, options);
        const reposData = await reposResponse.json();

        console.log(`--- Informacioni per ${username} ---`);
        console.log(`Emri: ${userData.name || 'Nuk ka emer'}`);
        console.log(`Sasia e Repositories: ${reposData.length}`);
        
    } catch (error) {
        console.error("Ndodhi nje gabim gjate kerkeses:", error.message);
    }
}

module.exports = getUserGit;