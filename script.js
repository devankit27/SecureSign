  let signin = document.querySelector(".signin");
  let signup = document.querySelector(".signup");
  let showsignup = document.querySelector("#showsignup");
  let showsignin = document.querySelector("#showsignin");
  let signinsubmit = document.querySelector("#signinsubmit");
  let signupsubmit = document.querySelector("#signupsubmit");



  // default mai signup hidden
  signup.style.display = "none";

  // switch signin → signup
  showsignup.addEventListener("click", function (e) {
    e.preventDefault();
    signup.style.display = "block";
    signin.style.display = "none";
  });

  // switch signup → signin
  showsignin.addEventListener("click", function (e) {
    e.preventDefault();
    signin.style.display = "block";
    signup.style.display = "none";
  });

  // alerts
  signinsubmit.addEventListener("click", function (event) {
    event.preventDefault();
    alert("✅ You have signed in successfully!");
    location.reload();
  });

  signupsubmit.addEventListener("click", function (event) {
    event.preventDefault();
    alert("✅ You have signed up successfully!");
    location.reload();
  });

  document.querySelectorAll(".togglePassword").forEach(toggle => {
    toggle.addEventListener("click", function () {
      let input = document.getElementById(this.dataset.target);

    if (input.type === "password") {
      input.type = "text";
      this.innerHTML = "<i class='fa-regular fa-eye-slash'></i>";
    } else {
      input.type = "password";
      this.innerHTML = "<i class='fa-regular fa-eye'></i>";
    }
  });
});

document.querySelector(".fa-google").parentElement.addEventListener("click", () => {
  alert("Redirecting to Google ...");
  window.location.href = "https://accounts.google.com/";
});

document.querySelector(".fa-facebook-f").parentElement.addEventListener("click", () => {
  alert("Redirecting to Facebook...");
  window.location.href = "https://www.facebook.com/login/";
});

document.querySelector(".fa-twitter").parentElement.addEventListener("click", () => {
  alert("Redirecting to Twitter...");
  window.location.href = "https://twitter.com/login";
});

document.querySelector(".fa-linkedin-in").parentElement.addEventListener("click", () => {
  alert("Redirecting to LinkedIn...");
  window.location.href = "https://www.linkedin.com/login";
});







