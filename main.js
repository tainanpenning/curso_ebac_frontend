document.addEventListener("DOMContentLoaded", function(){
    const avatar = document.querySelector("#avatar");
    const name = document.querySelector("#name");
    const userName = document.querySelector("#username");
    const bio = document.querySelector("#bio")
    const repository = document.querySelector("#repository-number");
    const followers = document.querySelector("#followers-number");
    const following = document.querySelector("#following-number");
    const profileLink = document.querySelector("#github-link");


    fetch("https://api.github.com/users/tainanpenning")
        .then(function(response){
            return response.json();
        })
            .then(function(json){
                avatar.src = json.avatar_url;
                name.innerText = json.name;
                userName.innerText = json.login;
                bio.innerText = json.bio;
                repository.innerText = json.public_repos;
                followers.innerText = json.followers;
                following.innerText = json.following;
                profileLink.href = json.html_url;
            })

            // Adicionando uma tela de erro só para fazer uma graça :)

                .catch(function(error){
                    const errorScreen = document.createElement("div");

                    errorScreen.style.position = "fixed";
                    errorScreen.style.top = "0";
                    errorScreen.style.left = "0";
                    errorScreen.style.width = "100vw";
                    errorScreen.style.height = "100vh";
                    errorScreen.style.backgroundImage = "url('images/HTML-404-Typed-Message.png')";
                    errorScreen.style.backgroundSize = "cover";
                    errorScreen.style.backgroundPosition = "center";

                    document.body.appendChild(errorScreen);
                })
})