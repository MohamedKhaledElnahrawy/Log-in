//selectors
var welcomeMsg = document.getElementById("welcome");
var logOut = document.getElementById("outBtn");
var myName = JSON.parse(localStorage.getItem("currentUserName"));
if (myName) {
  welcomeMsg.innerHTML = `welcome ${myName}`;
} else {
  window.location.href = "login.html"; //after logOut You Can’t go back to home again by clicking on Browser Arrows
}

//event
logOut.addEventListener("click", function (e) {
  localStorage.removeItem("currentUserName"); //after clicking logOut, delete the name from local storage so you can not go back again according the previous condition in line 5
  window.location.href = "login.html";
});

//event in btn in resopnsive nabar in small screen
var btnInResponsive = document.querySelector(".navbar-toggler-icon ");
btnInResponsive.addEventListener("click", function () {
  logOut.style.setProperty("width", "100%");
});
