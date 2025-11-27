function showPage(pageID){
    const pages = document.querySelectorAll(".page"); // cari semua section page
    pages.forEach(p => p.style.display = "none"); // sembunyikan semua

    document.getElementById(pageID).style.display = "block"; // tampilkan 1 sesuai klik

    // jika mobile, sidebar otomatis nutup
    document.getElementById("sidebar").classList.remove("show");
}

// halaman awal Home tampil otomatis
document.addEventListener("DOMContentLoaded", ()=> showPage("home"));


// ====== HAMBURGER MENU ======
function toggleMenu(){
    document.getElementById("sidebar").classList.toggle("show");
}
