// ARRAY OBJECT + LOCAL STORAGE
let dataSiswa =
  JSON.parse(
    localStorage.getItem("DATA_SISWA")
  ) || [];

let indexEdit = -1;

// SIMPAN KE LOCAL STORAGE
function simpanKeStorage() {
  localStorage.setItem(
    "DATA_SISWA",
    JSON.stringify(dataSiswa)
  );
}

// HITUNG NILAI AKHIR
function hitungNilaiAkhir(tugas, uts, uas) {
  return (tugas + uts + uas) / 3;
}

// GRADE
function grade(nilai) {
  if (nilai >= 90) return "A";
  if (nilai >= 80) return "B";
  if (nilai >= 70) return "C";
  return "D";
}

// STATUS KELULUSAN
function statusLulus(nilai) {
  return nilai >= 75
    ? "Lulus"
    : "Tidak Lulus";
}

// SIMPAN DATA SISWA
function simpan() {

  const nama =
    document.getElementById("nama").value.trim();

  const tugas =
    Number(
      document.getElementById("tugas").value
    );

  const uts =
    Number(
      document.getElementById("uts").value
    );

  const uas =
    Number(
      document.getElementById("uas").value
    );

  if (!nama) {
    alert("Masukkan nama siswa!");
    return;
  }

  dataSiswa.push({
    nama,
    tugas,
    uts,
    uas
  });

  simpanKeStorage();

  tampilkanData();
  bersihkan();
}

// TAMPILKAN DATA
function tampilkanData() {

  let html = "";
  let totalKelas = 0;

  dataSiswa.forEach((siswa, index) => {

    const akhir =
      hitungNilaiAkhir(
        siswa.tugas,
        siswa.uts,
        siswa.uas
      );

    totalKelas += akhir;

    html += `
      <div class="card">

        <h3>
          ${index + 1}. ${siswa.nama}
        </h3>

        <p>Nilai Tugas : ${siswa.tugas}</p>
        <p>Nilai UTS : ${siswa.uts}</p>
        <p>Nilai UAS : ${siswa.uas}</p>

        <p>
          Nilai Akhir :
          ${akhir.toFixed(2)}
        </p>

        <p>
          Grade :
          ${grade(akhir)}
        </p>

        <p>
          Status :
          <span class="${
            statusLulus(akhir) === "Lulus"
              ? "lulus"
              : "tidak-lulus"
          }">
            ${statusLulus(akhir)}
          </span>
        </p>

        <div class="aksi">

          <button
            class="edit"
            onclick="editData(${index})">
            Edit
          </button>

          <button
            class="hapus"
            onclick="hapus(${index})">
            Hapus
          </button>

        </div>

      </div>
    `;
  });

  let rataRata = 0;

  if (dataSiswa.length > 0) {
    rataRata =
      totalKelas / dataSiswa.length;
  }

  html += `
    <div class="total-box">
      Rata-rata Kelas :
      ${rataRata.toFixed(2)}
    </div>
  `;

  document.getElementById(
    "hasil"
  ).innerHTML = html;
}

// EDIT DATA
function editData(index) {

  document.getElementById("nama").value =
    dataSiswa[index].nama;

  document.getElementById("tugas").value =
    dataSiswa[index].tugas;

  document.getElementById("uts").value =
    dataSiswa[index].uts;

  document.getElementById("uas").value =
    dataSiswa[index].uas;

  indexEdit = index;

  document.getElementById(
    "tombolTambah"
  ).disabled = true;

  document.getElementById(
    "tombolUpdate"
  ).disabled = false;
}

// UPDATE DATA
function ubah() {

  if (indexEdit === -1) return;

  dataSiswa[indexEdit] = {
    nama:
      document.getElementById("nama").value,
    tugas:
      Number(
        document.getElementById("tugas").value
      ),
    uts:
      Number(
        document.getElementById("uts").value
      ),
    uas:
      Number(
        document.getElementById("uas").value
      )
  };

  simpanKeStorage();

  tampilkanData();
  bersihkan();
}

// HAPUS DATA
function hapus(index) {

  dataSiswa.splice(index, 1);

  simpanKeStorage();

  tampilkanData();
}

// BERSIHKAN FORM
function bersihkan() {

  document.getElementById("nama").value = "";
  document.getElementById("tugas").value = "";
  document.getElementById("uts").value = "";
  document.getElementById("uas").value = "";

  indexEdit = -1;

  document.getElementById(
    "tombolTambah"
  ).disabled = false;

  document.getElementById(
    "tombolUpdate"
  ).disabled = true;
}

// TAMPILKAN DATA SAAT HALAMAN DIBUKA
tampilkanData();