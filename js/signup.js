//selectors
var form = document.forms[0];

var myList = [];
//conditions
if (localStorage.getItem("box")) {
  myList = JSON.parse(localStorage.getItem("box"));
}

//functions

function addData() {
  var emailValue = form.querySelector("#mail").value.trim();
  var emailExists = false;
  for (var i = 0; i < myList.length; i++) {
    if (myList[i].email === emailValue) {
      emailExists = true;
      break;
    }
  }
  if (emailExists) {
    form.querySelector("#emailExist").classList.remove("d-none");
    form.querySelector("#done").classList.add("d-none");
  } else {
    if (nameValidation() && emailValidation() && passValidation()) {
      var data = {
        name: form.querySelector("#name-input").value,
        email: form.querySelector("#mail").value,
        password: form.querySelector("#pass").value,
      };
      myList.push(data);
      localStorage.setItem("box", JSON.stringify(myList));
      clearInputs();
      form.querySelector("#required").classList.add("d-none");
      form.querySelector("#done").classList.remove("d-none");
      form.querySelector("#emailExist").classList.add("d-none");
    } else {
      form.querySelector("#required").classList.remove("d-none");
      form.querySelector("#done").classList.add("d-none");
      form.querySelector("#emailExist").classList.add("d-none");
    }
  }
}

function nameValidation() {
  var pattern = /^[a-zA-Z0-9]{3,15}[\w]{0,3}$/;
  var text = form.querySelector("#name-input").value;
  if (pattern.test(text)) {
    form.querySelector("#name-input").classList.add("is-valid");
    form.querySelector("#name-input").classList.remove("is-invalid");
    form.querySelector("#nameMsg").classList.add("d-none");

    return true;
  } else {
    form.querySelector("#name-input").classList.add("is-invalid");
    form.querySelector("#name-input").classList.remove("is-valid");
    form.querySelector("#nameMsg").classList.remove("d-none");

    return false;
  }
}

function emailValidation() {
  var pattern = /^[a-zA-Z0-9]{3,}@[a-zA-Z]{2,}\.(com|net|eg)$/;
  var text = form.querySelector("#mail").value;
  if (pattern.test(text)) {
    form.querySelector("#mail").classList.add("is-valid");
    form.querySelector("#mail").classList.remove("is-invalid");
    form.querySelector("#emailMsg").classList.add("d-none");
    return true;
  } else {
    form.querySelector("#mail").classList.add("is-invalid");
    form.querySelector("#mail").classList.remove("is-valid");
    form.querySelector("#emailMsg").classList.remove("d-none");
    return false;
  }
}

function passValidation() {
  var pattern = /^[a-zA-Z0-9]{6,}$/;
  var text = form.querySelector("#pass").value;
  if (pattern.test(text)) {
    form.querySelector("#pass").classList.add("is-valid");
    form.querySelector("#pass").classList.remove("is-invalid");
    form.querySelector("#passMsg").classList.add("d-none");
    return true;
  } else {
    form.querySelector("#pass").classList.add("is-invalid");
    form.querySelector("#pass").classList.remove("is-valid");
    form.querySelector("#passMsg").classList.remove("d-none");

    return false;
  }
}

function clearInputs() {
  form.querySelector("#name-input").value = null;
  form.querySelector("#mail").value = null;
  form.querySelector("#pass").value = null;
  form.querySelector("#pass").classList.remove("is-valid");
  form.querySelector("#mail").classList.remove("is-valid");
  form.querySelector("#name-input").classList.remove("is-valid");
}

// events

form.querySelector("button").addEventListener("click", function (e) {
  e.preventDefault();
  addData();
});
