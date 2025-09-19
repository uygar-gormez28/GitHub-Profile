document.querySelector(".btn").addEventListener("click", async () => {
  const userName = document.querySelector(".searchInput");

  const response = await fetch(`https://api.github.com/users/${userName}`);

  const detailsContainer = document.querySelector(".details");

  const data = await response.json();

  if (response.ok) {
    detailsContainer.style.display = "flex";
    document.querySelector("#results").innerHTML = `
    

    <div class="profile">
     
    <div class="profile-image"> <img src="${data.avatar_url}"/></div>

    <div class="profile-details"> 
     <h2 class="name">${data.name || data.login}</h2> 
     <p class="username">@${data.login}</p>
     <p class="bio">${data.bio || "böyle bir hesap yok"}</p>
     
     <div class="stats">
     
       <div>
       <div class=" stats-name"> Public repo sayısı</div>
       <div class=" stats-value"> ${data.public.repos}</div>
       </div>

       <div>
       <div class=" stats-name"> takipçi repo sayısı</div>
       <div class=" stats-value"> ${data.fallowers}</div>
       </div>

       <div>
       <div class=" stats-name"> takip edilen sayısı</div>
       <div class=" stats-value"> ${data.fallowing}</div>
       </div>




     </div>
     
     </div>

    </div>
    `;
  }
});
