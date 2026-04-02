function login() {
  let name = document.getElementById("username").value;

  if(name === "") {
    alert("Enter name first!");
  } else {
    localStorage.setItem("studentName", name);
    window.location.href = "dashboard.html";
  }
}