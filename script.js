const searchDropdown =
    document.querySelector(".search-dropdown");

const searchBtn =
    document.querySelector(".search-btn");

const searchIcon =
    document.querySelector(".search-icon");

/* estado inicial */
searchDropdown.classList.remove("active");

searchIcon.src = "imgs/search_icon.png";

searchBtn.addEventListener("click", () => {

    searchDropdown.classList.toggle("active");

    if(searchDropdown.classList.contains("active")){

        searchIcon.src = "imgs/x.svg";
        searchIcon.style.height = "35px";

    } else {

        searchIcon.src = "imgs/search_icon.png";
        searchIcon.style.height = "26px";

    }

});



