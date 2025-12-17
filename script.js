// Login Page
function logInUser()
{
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "")
    {
        alert("Please enter both Email & Password.");
        return;
    }

    if (email === "admin@gmail.com" && password === "12345")
    {
        alert("Login successful!");

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboardPage").style.display = "block";

        document.getElementById("username").innerText = "Welcome Admin!";

        document.querySelector(".header").style.display = "block";
        document.querySelector(".container").style.display = "block";
    } else {
        alert("Invalid login details");
    }
}
// Create Account
function goToSignup()
{
    window.location.href = "signup.html";
}

function goToReset()
{
    window.location.href = "reset.html";
}

function goToLogin()
{
    document.querySelector(".login").style.display = "block";
    document.querySelector(".acc").style.display = "none";
}

function goToSignup()
{
    document.querySelector(".login").style.display = "none";
    document.querySelector(".acc").style.display = "block";
}

function signupUser()
{
    let name = document.getElementById("name").value;
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPass").value;

    if (name === "" || email === "" || pass === "")
    {
        alert("Please fill all fields!");
    } else {
        alert("Account created successfully!");
        goToLogin();
    }
}

// Forgot Page

function goToSignup()
{
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("signupPage").style.display = "block";
    document.getElementById("forgotPage").style.display = "none";
}

function goToLogin()
{
    document.getElementById("loginPage").style.display = "block";
    document.getElementById("signupPage").style.display = "none";
    document.getElementById("forgotPage").style.display = "none";
}

function goToForgot()
{
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("signupPage").style.display = "none";
    document.getElementById("forgotPage").style.display = "block";
}

function backToLogin()
{
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("signupPage").style.display = "none";
    document.getElementById("forgotPage").style.display = "block";
}

function loginUser()
{
    alert("Login Button Clicked");
}

function signupUser()
{
    alert("Signup Successful!");
}

function sendresetlink()
{
    alert("Reset link sent to your email!");
}

// Dashboard

// Go to Doctor Page
function gotoDoctor() {
    alert("Opening Doctor Page...");
}

// Go to Appointment Page
function gotoAppointments() {
    alert("Opening Appointments Page...");
}

// Go to Pharmacy Page
function gotoPharmacy() {
    alert("Opening Pharmacy Page...");
}

// Go to Profile Page
function gotoProfile() {
    alert("Opening Profile Page...");
}

// Logout 
function logout() {

    alert("You have logged out");

   document.getElementById("loginPage").style.display = "block";
   document.getElementById("dashboardPage").style.display = "none";

   document.getElementById("container").style.display = "none";
   document.getElementById("header").style.display = "none";
}

//------View Doctor------

const doctors = [
    {name: "Dr. Arjun Kumar", specialist: "Cardiologist", experience: "12 years", fees: "₹800"},
    {name: "Dr. Neha Sharma", specialist: "Dermatologist", experience: "8 years", fees: "₹600"},
    {name: "Dr. Rohit Singh", specialist: "Neurologist", experience: "10 years", fees: "₹900"},
    {name: "Dr. Priya Desai", specialist: "Gynecologist", experience: "15 years", fees: "₹700"},
    {name: "Dr. Mahesh Patel", specialist: "Orthopedic", experience: "14 years", fees: "₹750"},
    {name: "Dr. Kiran Verma", specialist: "ENT Specialist", experience: "7 years", fees: "₹500"},
    {name: "Dr. Sanjay Rao", specialist: "General Physician", experience: "20 years", fees: "₹400"},
    {name: "Dr. Anjali Gupta", specialist: "Pediatrician", experience: "9 years", fees: "₹550"},
    {name: "Dr. Vikram Bansal", specialist: "Psychiatrist", experience: "11 years", fees: "₹850"},
    {name: "Dr. Pooja Mehta", specialist: "Eye Specialist", experience: "6 years", fees: "₹650"}
];

// Load Doctors

function showViewDoctorPage(){
     document.getElementById("dashboardPage").style.display = "block";
   document.getElementById("viewdoctorPage").style.display = "block";

   loadDoctors();
}

function loadDoctors() {
    let list = document.getElementById("doctorList");
    list.innerHTML = "";

    doctors.forEach(doc => {
        list.innerHTML += `
            <div class="doctor-card">
                <img src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="Doctor">
                
                <h2>${doc.name}</h2>
                <p><b>Specialist:</b> ${doc.specialist}</p>
                <p><b>Experience:</b> ${doc.experience}</p>
                <p><b>Fees:</b> ${doc.fees}</p>

                <button onclick="book('${doc.name}' , '${doc.specialist}')">Book Appointment</button>
            </div>
        `;
    });
}

//<button onclick = "book('${doc.name}', '${doc.specialist}')">Book Appointment</button>
// Search Function
function searchDoctor() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("doctor-card");

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].querySelector("h2").innerText.toLowerCase();
        cards[i].style.display = title.includes(input) ? "block" : "none";
    }
}

// Booking
/*function book(name) {
    alert("Booking appointment with " + name);
}*/

function book(name, specialist) {

    // Hide doctors page
    document.getElementById("viewdoctorPage").style.display = "none";

    // Show booking page
    document.getElementById("box").style.display = "block";

    // Save doctor data
    localStorage.setItem("doctorName", name);
    localStorage.setItem("doctorSpecialist", specialist);

    // Display doctor name & specialist on booking page
    document.getElementById("doctorName").innerText = name;
    document.getElementById("doctorSpecialist").innerText = "Specialist: " + specialist;
}

// Back Button
function goBack() {
   //window.location.href = "showViewDoctorPage";
  document.getElementById("viewdoctorPage").style.display = "none";
  document.getElementById("dashboardPage").style.display = "block";
}

//Booking Appointment

// Load doctor data from previous page
window.onload = function () {
   let docName = localStorage.getItem("doctorName");
   let specialist = localStorage.getItem("doctorSpecialist");

     document.getElementById("doctorName");
     //document.getElementById("doctorSpecialist").innerText = "Specialist: ";
};

// Confirm Booking
function confirmBooking() {
    let date = document.getElementById("date").value;
    let time = document.getElementById("timeSlot").value;
    let name = document.getElementById("patientName").value;
    let phone = document.getElementById("phone").value;

    if (date === "" || time === "" || name === "" || phone === "") {
        alert("⚠ Please fill out all details!");
        return;
    }

    alert(
        "🎉 Appointment Confirmed!\n\n" +
        "Doctor: " + localStorage.getItem("doctorName") + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Patient: " + name
    );
}

// Back to doctors page
function goBack() {
   // window.location.href = "view-doctor.html";
     document.getElementById("box").style.display = "none";
     document.getElementById("dashboardPage").style.display = "block";
}

// order medicines

function goBack() {
    //window.location.href = "index.html";
     document.getElementById("order").style.display = "none";
     document.getElementById("dashboardPage").style.display = "block";
}

function showOrder() {
    document.getElementById("dashboardPage").style.display = "block";  // hide dashboard
    document.getElementById("order").style.display = "block";         // show order page
}

function addToCart(item) {
    alert(item + " added to cart!");
}

function addToWish(item) {
    alert(item + " added to wishlist!");
}

function placeOrder() {
    let address = document.getElementById("address").value;

    if (address.trim() === "") {
        alert("Please enter delivery address!");
        return;
    }

    alert("Order placed successfully!\nDelivery Address:\n" + address);
}

// Profile Page

// myprofile.js
// Uses localStorage to store profile and avatar (base64)
// Default avatar uses the uploaded file path provided earlier

const STORAGE_KEY = 'careplus_profile_v2';
const AVATAR_KEY = 'careplus_avatar_v2';
const THEME_KEY = 'careplus_theme_v2';

// Default values
const defaults = {
  name: 'Admin User',
  role: 'Administrator',
  email: 'admin@careplus.com',
  phone: '+91 98765 43210',
  address: 'New Delhi, India'
};

const $ = id => document.getElementById(id);

// load profile & avatar
function loadProfile(){
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  const profile = Object.assign({}, defaults, saved);

  $('displayName').innerText = profile.name;
  $('displayRole').innerText = profile.role;
  $('displayEmail').innerText = profile.email;
  $('displayPhone').innerText = profile.phone;
  $('displayLocation').innerText = profile.address;

  $('inputName').value = profile.name;
  $('inputRole').value = profile.role;
  $('inputEmail').value = profile.email;
  $('inputPhone').value = profile.phone;
  $('inputAddress').value = profile.address;

  // avatar: first check stored base64, else use provided file path
  const avatarData = localStorage.getItem(AVATAR_KEY);
  if(avatarData){
    $('avatarImg').src = avatarData;
  } else {
    // default image path (user uploaded file). Use exact path from your session:
    $('avatarImg').src = '/sandbox/mnt/data/17639690948008517828641536848007.jpg';
  }

  // theme
  const theme = localStorage.getItem(THEME_KEY) || 'light';
  setTheme(theme);
}

// save profile
function saveProfile(){
  const profile = {
    name: $('inputName').value.trim() || defaults.name,
    role: $('inputRole').value,
    email: $('inputEmail').value.trim() || defaults.email,
    phone: $('inputPhone').value.trim() || defaults.phone,
    address: $('inputAddress').value.trim() || defaults.address
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  loadProfile();
  alert('Profile saved locally.');
}

// avatar upload: convert to base64 and store
function handleAvatarFile(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    const dataUrl = e.target.result;
    // set image & store
    $('avatarImg').src = dataUrl;
    localStorage.setItem(AVATAR_KEY, dataUrl);
  };
  reader.readAsDataURL(file);
}

// clear avatar (reset to default)
function clearAvatar(){
  localStorage.removeItem(AVATAR_KEY);
  $('avatarImg').src = '/sandbox/mnt/data/17639690948008517828641536848007.jpg';
}

// dark mode toggle
function setTheme(mode){
  if(mode === 'dark'){
    document.documentElement.classList.add('dark');
    $('darkToggle').innerText = '☀';
  } else {
    document.documentElement.classList.remove('dark');
    $('darkToggle').innerText = '🌙';
  }
  localStorage.setItem(THEME_KEY, mode);
}

// init handlers
function init(){
  // load saved profile
  loadProfile();

  // edit button scrolls to form
  $('editBtn').addEventListener('click', () => {
    $('inputName').focus();
    window.scrollTo({ top: $('profileForm').offsetTop - 30, behavior: 'smooth' });
  });

  // avatar change
  $('changePhoto').addEventListener('click', ()=> $('avatarInput').click());
  $('avatarInput').addEventListener('change', (ev)=> {
    const file = ev.target.files && ev.target.files[0];
    if(file) handleAvatarFile(file);
  });

  // save / cancel
  $('saveBtn').addEventListener('click', (e)=> { e.preventDefault(); saveProfile(); });
  $('cancelBtn').addEventListener('click', (e)=> { e.preventDefault(); loadProfile(); alert('Canceled'); });

  // back
  $('backToDashboard').addEventListener('click', ()=> window.location.href = 'index.html');

  // dark toggle
  $('darkToggle').addEventListener('click', ()=>{
    const current = localStorage.getItem(THEME_KEY) || 'light';
    setTheme(current === 'light' ? 'dark' : 'light');
  });
}

// run init on DOM ready
document.addEventListener('DOMContentLoaded', init);

// change-password.js
// Stores password in localStorage under key 'careplus_password_v1'
// Default password is "12345" for demo

const PW_KEY = 'careplus_password_v1';
if(!localStorage.getItem(PW_KEY)) localStorage.setItem(PW_KEY, '12345');

document.addEventListener('DOMContentLoaded', ()=> {
  const oldPw = document.getElementById('oldPw');
  const newPw = document.getElementById('newPw');
  const confirmPw = document.getElementById('confirmPw');
  const pwSave = document.getElementById('pwSave');
  const pwBack = document.getElementById('pwBack');

  pwSave.addEventListener('click', ()=>{
    const stored = localStorage.getItem(PW_KEY);
    if(oldPw.value !== stored){
      alert('Current password is incorrect.');
      return;
    }
    if(newPw.value.length < 4){
      alert('New password should be at least 4 characters.');
      return;
    }
    if(newPw.value !== confirmPw.value){
      alert('Passwords do not match.');
      return;
    }
    localStorage.setItem(PW_KEY, newPw.value);
    alert('Password changed successfully.');
    window.location.href = 'myprofile.html';
  });

  pwBack.addEventListener('click', ()=> window.location.href = 'myprofile.html');
});