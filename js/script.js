// toggle class active
const naavbarNav = document.querySelector(".navbar-nav");
// saat hamburger menu di klick
document.querySelector("#hamburger-menu").onclick = () => {
  naavbarNav.classList.toggle("active");
};

// klick diluar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !naavbarNav.contains(e.target)) {
    naavbarNav.classList.remove("active");
  }
});

// Kirim Pesan
function initEmailJS() {
emailjs.init("IgFpYfjrIMlxsY-S7");
}

initEmailJS();

function kirimEmail(event) {

event.preventDefault();

var nama = document.getElementById("nama").value;
var email = document.getElementById("email").value;
var no_hp = document.getElementById("no_hp").value;

emailjs.send("service_3onbh0d", "template_tzs65gr", {
name: nama,
email: email,
no_hp: no_hp
})

.then(function(response) {

alert("Pesan berhasil dikirim");

document.getElementById("nama").value = "";
document.getElementById("email").value = "";
document.getElementById("no_hp").value = "";

})

.catch(function(error) {

alert("Pesan gagal dikirim");

console.log(error);

});

}