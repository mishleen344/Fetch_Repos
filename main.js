//Main Variables

let theInput = document.querySelector(".get-repos input");
let getButton = document.querySelector(".get-button");
let reposData = document.querySelector(".show-data");

getButton.onclick = function () {
    getRepos();
}
//Get Repos function
function getRepos(){
    if(theInput.value == "")
    {
        reposData.innerHTML = `<span>Please write GitHub Username.</span>`
    }
    else{
        fetch(`https://api.github.com/users/${theInput.value}/repos`)
        .then((response)=>
        {
            return response.json();
        })
        .then((repositories) =>{
            //Emoty the container
            reposData.innerHTML = '';

            // Loop on Repositories
            repositories.forEach(repo => {
                // Create Main div element
                let mainDiv = document.createElement("div");
                let repoName = document.createTextNode(repo.name);
                mainDiv.appendChild(repoName);

                //create repo url 
                let theUrl = document.createElement("a");
                let urlText  = document.createTextNode("visit");
                theUrl.appendChild(urlText);

                // Add the href 
                theUrl.href = `https://github.com/${theInput.value}/${repo.name}`;

                // set attribute blank
                theUrl.setAttribute('target' , '_blank');

                // Append Url Anchor to main Div
                mainDiv.appendChild(theUrl);

                //create stars count span
                let starsSpan = document.createElement("span");
                let starsText = document.createTextNode(`Starts ${repo.stargazers_count}`);
                starsSpan.appendChild(starsText);
                mainDiv.appendChild(starsSpan);

                //Add class on main div
                mainDiv.className = 'repo-box';

                // Append the main div to container
                reposData.appendChild(mainDiv);
            });
        }).catch(
            reposData.innerHTML = `<span>Please Confirm Your Connection Internet!</span>`
            );
    }
}