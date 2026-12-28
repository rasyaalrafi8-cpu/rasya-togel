
const ADMIN = "6285185162066";

const packages = [
  {name:"2K", detail:"1 HARI", price:2000},
  {name:"3K", detail:"2 HARI", price:3000},
  {name:"4K", detail:"4 HARI", price:4000},
  {name:"5K", detail:"5 HARI", price:5000},
  {name:"10K", detail:"PERMANEN SELAMANYA", price:10000},
  {name:"20K", detail:"VIP + 2 KONTAK + ADMIN", price:20000}
];

let selected = null;
let finalOrder = "";

const packageGrid = document.getElementById("packageGrid");

function renderPackages() {
  packageGrid.innerHTML = packages.map((item,index) => `
    <div class="package-card">
      <h3>${item.name}</h3>
      <p>${item.detail}</p>
      <div class="price">
        Rp${item.price.toLocaleString("id-ID")}
      </div>
      <button class="primary-btn"
        onclick="selectPackage(${index})">
        PILIH PAKET
      </button>
    </div>
  `).join("");
}

renderPackages();

function showSection(id) {
  document.querySelectorAll("main > section")
    .forEach(section => section.classList.add("hidden"));

  const target = document.getElementById(id);
  target.classList.remove("hidden");

  if(id === "services") {
    document.getElementById("packages").classList.remove("hidden");
  }

  window.scrollTo({top:0,behavior:"smooth"});
}

function showService(service) {
  if(service === "kontak") {
    document.querySelectorAll(".service-card")
      .forEach(card => card.classList.remove("active"));

    document.querySelector(".service-card").classList.add("active");

    document.getElementById("packages").classList.remove("hidden");
    document.getElementById("packages")
      .scrollIntoView({behavior:"smooth"});
  }
}

function selectPackage(index) {
  selected = packages[index];

  document.getElementById("selectedPackage").textContent =
    selected.name + " - " + selected.detail +
    " | Rp" + selected.price.toLocaleString("id-ID");

  document.getElementById("buyerName").value = "";
  document.getElementById("buyerPhone").value = "";

  updatePreview();

  showSection("order");
}

function updatePreview() {
  if(!selected) return;

  const name = document.getElementById("buyerName").value.trim() || "[NAMA BUYER]";
  const phone = document.getElementById("buyerPhone").value.trim() || "[NOMOR WA]";

  document.getElementById("orderFormat").value =
`*ORDER RIKZ JOKI ELITE*

Nama Buyer: ${name}
Nomor SV: +62${phone}

Paket: ${selected.name}
Durasi: ${selected.detail}
Harga: Rp${selected.price.toLocaleString("id-ID")}

Status: MENUNGGU PEMBAYARAN`;
}

document.getElementById("buyerName")
  .addEventListener("input", updatePreview);

document.getElementById("buyerPhone")
  .addEventListener("input", updatePreview);

function createOrder() {
  const name = document.getElementById("buyerName").value.trim();
  const phone = document.getElementById("buyerPhone").value.trim();

  if(!selected) {
    alert("Silakan pilih paket terlebih dahulu!");
    return;
  }

  if(!name || !phone) {
    alert("Nama dan nomor WhatsApp wajib diisi!");
    return;
  }

  if(!/^[1-9][0-9]{8,13}$/.test(phone)) {
    alert("Nomor WhatsApp tidak valid. Gunakan format tanpa angka 0 di depan.");
    return;
  }

  finalOrder =
`*ORDER RIKZ JOKI ELITE*

Nama Buyer: ${name}
Nomor WhatsApp: +62${phone}

Paket: ${selected.name}
Durasi: ${selected.detail}
Total: Rp${selected.price.toLocaleString("id-ID")}

Status: MENUNGGU KONFIRMASI ADMIN`;

  document.getElementById("paymentPrice").textContent =
    "Rp" + selected.price.toLocaleString("id-ID");

  document.getElementById("finalFormat").value = finalOrder;

  showSection("payment");
}

function showConfirmation() {
  document.getElementById("finalFormat").value = finalOrder;
  showSection("confirmation");
}

async function copyOrder() {
  if(!finalOrder) return;

  try {
    await navigator.clipboard.writeText(finalOrder);
    alert("Format pesanan berhasil disalin!");
  } catch(error) {
    const textArea = document.getElementById("finalFormat");
    textArea.select();
    document.execCommand("copy");
    alert("Format pesanan disalin!");
  }
}

function sendWhatsApp() {
  if(!finalOrder) return;

  const message = encodeURIComponent(
    finalOrder +
    "\n\nSaya ingin mengonfirmasi pesanan. Mohon admin memeriksa pembayaran saya."
  );

  window.open(
    `https://wa.me/${ADMIN}?text=${message}`,
    "_blank"
  );
}

function contactAdmin(service) {
  const message = encodeURIComponent(
    `Halo Admin RIKZZ JOKI ELITE, saya ingin bertanya tentang ${service}.`
  );

  window.open(`https://wa.me/${ADMIN}?text=${message}`, "_blank");
}

function checkOrder() {
  showSection("status");
}

function backToPackages() {
  showSection("services");
  document.getElementById("packages")
    .scrollIntoView({behavior:"smooth"});
}
