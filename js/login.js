//selectors
var form = document.forms[0];
var emailInput = document.getElementById("email-input");
var passInput = document.getElementById("pass");
var msgRequired = document.getElementById("required");
var inCorrectMsg = document.getElementById("inCorrectMsg");
var myList;

//conditions
if (localStorage.getItem("box")) {
  myList = JSON.parse(localStorage.getItem("box"));
} else {
  var myList = [];
}

//functions & events
form.querySelector(".sign-btn").addEventListener("click", function () {
  var emailExitis = false;
  var passExitis = false;
  var userName = "";
  for (var i = 0; i < myList.length; i++) {
    if (
      myList[i].email === emailInput.value &&
      myList[i].password === passInput.value
    ) {
      emailExitis = true;
      passExitis = true;
      userName = myList[i].name;
      form.querySelector("#inCorrectMsg").classList.add("d-none");
      form.querySelector("#required").classList.add("d-none");
      break;
    }
  }
  if (emailExitis && passExitis) {
    localStorage.setItem("currentUserName", JSON.stringify(userName));
    window.location.href = "home.html";
    clearInputs();
  } else {
    if (emailInput.value == "" && passInput.value == "") {
      form.querySelector("#required").classList.remove("d-none");
    } else {
      form.querySelector("#inCorrectMsg").classList.remove("d-none");
      form.querySelector("#required").classList.add("d-none");
    }
  }
});

function clearInputs() {
  form.querySelector("#email-input").value = null;
  form.querySelector("#pass").value = null;
}
