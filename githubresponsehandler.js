import { myData } from './githubapihandler.js';


async function seeData() {
  const data = await myData();


document.getElementById('avatarid').src = data.avatar_url ;
document.getElementById('repos').innerHTML = data.public_repos;
document.getElementsByTagName('h2')[0].innerHTML = data.name ; 
document.getElementsByClassName('git_profile')[0].innerHTML = data.login

  }

seeData();




const projectContainer = document.querySelector('.grid-inner');
    projectContainer.innerHTML = '';

    document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("insta-grid");

  // List your image paths here
  const images = [
    { url: 'assets/2.png', likes: '1.2k' },
    { url: 'assets/Copilot_20250827_130314.png', likes: '850' },
    { url: 'assets/faluda , waffle , browne bowl.png', likes: '2.4k' },
  ];

  // Generate cards dynamically
  images.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "mini-card";
    
    card.style.animationDelay = `${index * 0.1}s`;

    card.innerHTML = `
      <img src="${item.url}" alt="Post ${index + 1}">
      <div class="stats-overlay">
        <i class="fa-solid fa-heart"></i> ${item.likes}
      </div>
    `;

    container.appendChild(card);
  });
});