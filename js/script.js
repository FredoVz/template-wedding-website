// Countdown
simplyCountdown(".simply-countdown", {
  year: 2026, //required
  month: 11, //required
  day: 20, //required
  hours: 8, //Default is 0 [0-23] integer
  words: {
    days: {
      //words displayed into the countdown
      singular: "hari",
      plural: "hari",
    },
    hours: {
      singular: "jam",
      plural: "jam",
    },
    minutes: {
      singular: "menit",
      plural: "menit",
    },
    seconds: {
      singular: "detik",
      plural: "detik",
    },
  },
});

//Mengatur bug hamburger navbar sticky top tablet dan mobile dan ketika klik hamburger overflow jadi visible dan sebaliknya
const stickyTop = document.querySelector(".sticky-top");
const offcanvas = document.querySelector(".offcanvas");

//Mengatur bug hamburger navbar sticky top ketika offcanvas di show
offcanvas.addEventListener("show.bs.offcanvas", function () {
  stickyTop.style.overflow = "visible";
});

//Mengatur bug hamburger navbar sticky top ketika offcanvas di hidden
offcanvas.addEventListener("hidden.bs.offcanvas", function () {
  stickyTop.style.overflow = "hidden";
});

//Menjalankan disable scroll ketika pertama kali masuk ke halaman website
const rootElement = document.querySelector(":root");
const audioIconWrapper = document.querySelector(".audio-icon-wrapper");
const audioIcon = document.querySelector(".audio-icon-wrapper i");
const song = document.querySelector("#song");
let isPlaying = false;

function disableScroll() {
  scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

  window.onscroll = function () {
    window.scrollTo(scrollTop, scrollLeft);
  };

  rootElement.style.scrollBehavior = "auto";
}

//Menjalankan enable scroll ketika klik tombol lihat undangan
function enableScroll() {
  window.onscroll = function () {};
  const rootElement = document.querySelector(":root");
  rootElement.style.scrollBehavior = "smooth";

  //Set local storage untuk menyimpan status opened
  //localStorage.setItem("opened", "true");
  playAudio();
}

function playAudio() {
  song.volume = 0.1;
  audioIconWrapper.style.display = "flex";
  song.play();
  isPlaying = true;
}

audioIconWrapper.onclick = function () {
  if (isPlaying) {
    song.pause();
    audioIcon.classList.remove("bi-disc");
    audioIcon.classList.add("bi-pause-circle");
  } else {
    song.play();
    audioIcon.classList.add("bi-disc");
    audioIcon.classList.remove("bi-pause-circle");
  }

  isPlaying = !isPlaying;
};

//Jika tidak ada status opened di local storage maka jalankan disable scroll
// if (!localStorage.getItem("opened")) {
//   disableScroll();
// }
disableScroll();

//Handle ketika klik selesai tombol submit
window.addEventListener("load", function () {
  const form = document.getElementById("my-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data,
    }).then(() => {
      alert("Konfirmasi kehadiran berhasil terkirim!");
    });
  });
});

// Fitur Ambil query url unuk mengambil nama dan ditampilkan pada halaman undangan
const urlParams = new URLSearchParams(window.location.search);
const nama = urlParams.get("n") || "";
const pronoun = urlParams.get("p") || "Bapak/Ibu/Saudara/i";

const namaContainer = document.querySelector(".hero h4 span");
namaContainer.innerText = `${pronoun} ${nama},`.replace(/ ,$/, ",");
//Contoh penggunaan url
/*

Pronoun = Bapak/Ibu/Saudara/i
Nama = Nama tamu untuk undangan

Pria (tanpa nama) = nama_website?p=Bapak
Wanita (tanpa nama) = nama_website?p=Ibu
Pria (tanpa pronoun) = nama_website?n=Fredo
Wanita (tanpa pronoun) = nama_website?n=Fulani
Pria (Lengkap) = nama_website?p=Bpk&n=Fredo
Wanita (Lengkap) = nama_website?p=Ibu&n=Fulani

*/

//Nama tamu akan otomatis terisi di form rsvp
document.querySelector("#nama").value = nama;
