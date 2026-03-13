let followBtn = document.getElementById("followBtn");

followBtn.addEventListener("click", function(){

    if(followBtn.innerText === "Follow"){
        followBtn.innerText = "Following";
    }
    else{
        followBtn.innerText = "Follow";
    }

});