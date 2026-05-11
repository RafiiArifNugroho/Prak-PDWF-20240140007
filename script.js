// script.js

function buatCard(){

  // ambil data input
  const nama = document.getElementById("nama").value;
  const blok = document.getElementById("blok").value;
  const telepon = document.getElementById("telepon").value;
  const status = document.getElementById("status").value;

  // validasi
  if(
    nama === "" ||
    blok === "" ||
    telepon === "" ||
    status === ""
  ){
    alert("Semua data wajib diisi!");
    return;
  }

  // ambil elemen hasil
  const hasil = document.getElementById("hasil");

  hasil.classList.remove("hidden");

  // tampilkan card
  hasil.innerHTML = `

    <div class="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 p-6 rounded-3xl shadow-2xl text-slate-900">

      <!-- HEADER -->
      <div class="flex justify-between items-center mb-6">

        <div>
          <h2 class="text-3xl font-bold">
            HERITAGE PLATINUM
          </h2>

          <p class="text-sm font-semibold">
            Exclusive Residence Access Card
          </p>
        </div>

        <div class="bg-black text-yellow-400 px-4 py-2 rounded-xl font-bold">
          ACTIVE
        </div>

      </div>

      <!-- CONTENT -->
      <div class="space-y-4 text-lg">

        <p>
          <span class="font-bold">
            Nama :
          </span>
          ${nama}
        </p>

        <p>
          <span class="font-bold">
            Blok :
          </span>
          ${blok}
        </p>

        <p>
          <span class="font-bold">
            Telepon :
          </span>
          ${telepon}
        </p>

        <p>
          <span class="font-bold">
            Status :
          </span>
          ${status}
        </p>

      </div>

      <!-- FOOTER -->
      <div class="mt-6 border-t border-black/30 pt-4 flex justify-between items-center">

        <div>
          <p class="font-semibold">
            Access Gate Authorized
          </p>

          <p class="text-sm">
            Heritage Platinum Residence
          </p>
        </div>

        <div class="text-5xl">
          🏡
        </div>

      </div>

    </div>

  `;
}