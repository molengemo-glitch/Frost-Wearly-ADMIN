document.addEventListener("DOMContentLoaded", function () {
    const formLogin = document.getElementById("formLogin");
    const inputEmail = document.getElementById("emailAdmin");
    const inputSandi = document.getElementById("sandiAdmin");
    const tombolMata = document.getElementById("tombolMata");
    const linkLupaSandi = document.getElementById("linkLupaSandi");

    // Tombol tampilkan/sembunyikan kata sandi
    if (tombolMata) {
        tombolMata.addEventListener("click", function () {
            if (inputSandi.type === "password") {
                inputSandi.type = "text";
                tombolMata.innerHTML = '<span class="iconify" data-icon="mdi:eye-off" data-width="20"></span>';
                tombolMata.title = "Sembunyikan Sandi";
            } else {
                inputSandi.type = "password";
                tombolMata.innerHTML = '<span class="iconify" data-icon="mdi:eye" data-width="20"></span>';
                tombolMata.title = "Lihat Sandi";
            }
        });
    }

    // Fungsi klik Lupa Password
    if (linkLupaSandi) {
        linkLupaSandi.addEventListener("click", function (event) {
            event.preventDefault();
            alert("Silakan hubungi IT Support Internal untuk reset kata sandi admin.");
        });
    }

    // Fungsi saat tombol "Masuk Ke Dashboard" ditekan
    if (formLogin) {
        formLogin.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = inputEmail.value.trim();
            const sandi = inputSandi.value.trim();

            if (email === "" || sandi === "") {
                alert("Email dan Kata Sandi tidak boleh kosong!");
            } else {
                // Langsung diarahkan ke halaman Dashboard tanpa pop-up alert
                window.location.href = "/PJBL/ADMIN/Dashboard/Index.html";
            }
        });
    }
});
