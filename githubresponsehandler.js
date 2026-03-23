import { myData } from './githubapihandler.js';


async function seeData() {
  const data = await myData();


document.getElementById('avatarid').src = data.avatar_url ;
document.getElementById('repos').innerHTML = data.public_repos;
document.getElementsByTagName('h2')[0].innerHTML = data.name ; 
document.getElementsByClassName('git_profile')[0].innerHTML = data.login
const repoResponse = `https://api.github.com/users/${data.login}/repos?sort=updated&per_page=3`
const projectContainer = document.querySelector('.grid-inner');
    projectContainer.innerHTML = '';

    // Dynamically create project cards
      const card = document.createElement('div');
      card.className = 'grid-inner glass-card ';

      console.log( repoResponse )
      

      card.innerHTML = `
        <h4>${data.name}</h4>
        <p>${data.description || 'No description available'}</p>
        <div class="repo-stats">
          <span>⭐ ${data.stargazers_count}</span>
          <span>🍴 ${data.forks_count}</span>
        </div>
        <a href="${data.html_url}" target="_blank" class="view-link">View Project</a>
      `;
      projectContainer.appendChild(card);
    ;
  }

seeData();