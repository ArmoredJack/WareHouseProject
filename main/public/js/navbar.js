document.addEventListener("DOMContentLoaded", async function() {
    await loadNavbar();

    let us = document.getElementById("user-section");
    let ud = document.getElementById("user-drop");
    let ls = document.getElementById("login-section");

    

});

async function loadNavbar() {
    const res = await fetch('/HTML/navbar.html');
    const data = await res.text();
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
        placeholder.innerHTML = data;
    }
}


async function loadFooter() {
    const res = await fetch('');
    const data = await res.text();
    const footerElement = document.getElementById('footer');
    if (footerElement) {
        footerElement.innerHTML = data;
    }
}