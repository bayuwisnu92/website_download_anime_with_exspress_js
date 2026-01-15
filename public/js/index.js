// Ambil elemen container dan form

let dataGlobal = []
const konten = document.querySelector(".konten2");

const form = document.getElementById('formnyaaja');
const modal = document.querySelector('.modal-body')

// Fungsi untuk menampilkan data dari localStorage

function ambilDataDariApi() {
    // 1. Kosongkan konten sebelum menambahkan data baru
    konten.innerHTML = '';
    konten.innerHTML = '<div class="text-center my-5">Memuat data...</div>';
    fetch('/api/anime/episodes')
    .then(response => {
        if (!response.ok) throw new Error('Gagal memuat data');
        return response.json();
    })
    .then(hasil => {
      dataGlobal = hasil;
      data(dataGlobal)
      hotanime(dataGlobal)
    })        
       .catch(error => {
        console.error(error);
        konten.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    });  
}

document.getElementById('inputSearch').addEventListener('input', function() {
  const searchTerm = this.value.trim().toLowerCase();
  console.log(searchTerm.length)
  
  // Jika input kosong, tampilkan semua data dan sembunyikan pesan "tidak ditemukan"
  if(searchTerm.length === 0) {
      data(dataGlobal);  // Tampilkan semua data
      hotanimenya.classList.add('hide');  // Sembunyikan pesan
      hotanime(dataGlobal)
      return;  // Keluar dari fungsi
  }
  
  // Jika ada input, lakukan pencarian
  const filteredData = dataGlobal.filter(item => 
      item.title.toLowerCase().includes(searchTerm)
  );
  
  data(filteredData);  // Tampilkan hasil pencarian
  hotanime(dataGlobal)
  
  // Toggle pesan "tidak ditemukan" berdasarkan hasil pencarian
  hotanimenya.classList.toggle('hide', filteredData.length > 0);
  hotanimenya.classList.toggle('show', filteredData.length === 0);
});


// Fungsi untuk menambahkan data ke konten anime
function data(hasil) {
  konten.innerHTML = '';

  // 1. Kumpulkan semua episode dalam satu array
  let allEpisodes = [];
  
  hasil.forEach(item => {    
      item.episodes.forEach(episode => {
          // Tambahkan informasi anime ke setiap episode
          allEpisodes.push({
              ...episode,
              anime_title: item.title,
              anime_status: item.status,
              anime_id: item.id
          });
      });
  });

  // 2. Urutkan episode berdasarkan tanggal rilis (terbaru pertama)
  allEpisodes.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));

  // 3. Tampilkan episode yang sudah diurutkan
  allEpisodes.forEach(episode => {
      const card = document.createElement("div");
      card.classList.add("col-md-6", "mb-3", "col-sm-12");

      const releaseDate = new Date(episode.release_date);
      const formattedDate = releaseDate.toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
      });

      card.innerHTML = `
          <div class="card bg-dark text-light" style="width: 18rem; position: relative; border-radius:14px; box-shadow:0 2px 8px rgba(0,0,0,0.10); border:none;">
              <div class="d-flex flex-row align-items-center p-2 bg-dark" 
                   style="height: 150px; width: 100%; border: 1px solid #444; border-radius:12px;">
                  <img src="${episode.cover_image || '/default-cover.jpg'}" 
                       class="h-100 object-fit-cover rounded me-3" 
                       alt="${episode.anime_title}" 
                       style="width: 100px; min-width:100px; max-width:100px;">
                  <div class="flex-grow-1 overflow-hidden">
                      <a href="/detail.html?anime_id=${episode.anime_id}&episode_id=${episode.id}&title=${episode.anime_title}" class="text-decoration-none">
                          <h6 class="card-title m-0 text-truncate text-white"
                              style="max-width: 180px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:block;">
                              ${episode.anime_title} - Episode ${episode.episode_number}
                          </h6>
                      </a>
                      <small class="text-secondary">Status: ${episode.anime_status}</small><br>
                      <small class="text-secondary">Rilis: ${formattedDate}</small>
                  </div>
              </div>
          </div>`;
      
      konten.appendChild(card);
  });
}

const hotanimenya = document.querySelector(".disinimasuk");

function hotanime(dataGlobal) {
  // 1. Kosongkan container terlebih dahulu
  hotanimenya.innerHTML = '';
  
  // 2. Buat container row
  const row = document.createElement("div");
  row.classList.add("row", "g-3");
  hotanimenya.appendChild(row);

  // 3. Urutkan data dari yang terbaru (berdasarkan timestamp atau ID)
  const sortedData = [...dataGlobal].reverse(); // Cara sederhana jika array sudah urut
  
  // Atau jika memiliki field timestamp:
  // const sortedData = [...dataGlobal].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // 4. Loop melalui data yang sudah diurutkan
  sortedData.slice(0,6).forEach(item => {
    const col = document.createElement("div");
    col.classList.add("col-md-3", "col-sm-6", "col-12");
    
    col.innerHTML = `
      <div class="card h-100 position-relative" style="border-radius: 14px; overflow: hidden; border: none;">
        <img src="${item.cover_image}" class="card-img-top w-100" alt="${item.title}" style="height: 300px; object-fit: cover;">
        
        <div class="position-absolute bottom-0 start-0 end-0 p-3" 
             style="background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); color: white;">
          <a href="detail.html?anime_id=${item.id}" style="text-decoration:none"><h5 class="card-title mb-1">${item.title}</h5></a>
          <p class="card-text mb-0">${item.status}</p>
        </div>
      </div>`;

    row.appendChild(col);
  });
}

function hapusData(index) {
  const id = index;
  fetch(`/api/coba/delete/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  })
    .then(response => {
      if (!response.ok) throw new Error('Gagal menghapus data');
      return response.json(); 
    })
    .then(hasil => {
      console.log(hasil)
      alert(hasil) 
      ambilDataDariApi();
    })
        // 3. Kosongkan lagi sebelum render (double safety)
      .catch(error => {
        console.error(error);
        // 5. Tampilkan pesan error
        konten.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    });

    // Refresh tampilan
    
}

function edit(index){
  document.getElementById('exampleModalLabel').textContent = 'Edit Data'
  const id = index;
  const form = document.getElementById('formnyaaja'); // Cara modern (direkomendasikan)
  form.classList.add('hide')
  
  const datanya = dataGlobal.filter(item => item.id == id);
  bersih()
  datanya.forEach(item => {
    const editaja = document.createElement("div");
    editaja.classList.add('form-edit')
    editaja.innerHTML =`<form id="formedit">
                <div class="mb-3">
                <input type="hidden" class="form-control" id="idnya" value='${item.id}'>
                <div class="mb-3">
                <label for="exampleFormControlInput1" class="form-label">Title</label>
                <input type="text" class="form-control" id="titleupdate" placeholder="masukan nama anime " value='${item.nama}'>
              </div>
              <div class="mb-3">
                <label for="exampleFormControlInput1" class="form-label">tempat gambar</label >
                <input type="text" class="form-control" id="gambarnamaupdate" placeholder="contoh  folderA/nama.jpg" value='${item.gambar}'>
              </div>
              <div class="mb-3">
                <label for="exampleFormControlInput1" class="form-label">durasi</label>
                <input type="text" class="form-control" id="durasiupdate" placeholder="contoh 25 Menit" value='${item.durasi}'>
              </div>
              <button type="submit" class="btn btn-primary btn-sm">update</button>
               </form>`

               modal.appendChild(editaja)
               document.getElementById('formedit').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  try {
    // 1. Ambil nilai form
    const id = document.getElementById('idnya').value;
    const nama = document.getElementById('titleupdate').value;
    const gambar = document.getElementById('gambarnamaupdate').value;
    const durasi = document.getElementById('durasiupdate').value;

    // 2. Validasi input
    if (!nama || !gambar || !durasi) {
      throw new Error('Semua field wajib diisi!');
    }

    // 3. Kirim data ke server
    const response = await fetch(`/api/coba/update/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nama,
        gambar, 
        durasi
      })
    });

    // 4. Handle response
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Gagal mengupdate data');
    }

    const result = await response.json();

    // 5. Tampilkan feedback ke user
    alert('Data berhasil diupdate!');
    console.log('Response:', result);

    // 6. Refresh data atau reset form
    muncul(); // Tampilkan form utama
    bersih(); // Bersihkan form edit
    ambilDataDariApi(); // Refresh data

  } catch (error) {
    console.error('Error:', error);
    alert(error.message || 'Terjadi kesalahan saat mengupdate data');
  }
});
  });
  
}


// Jalankan saat halaman dimuat
ambilDataDariApi();

function bersih(){
  const existingForm = modal.querySelector('.form-edit');
  if (existingForm) existingForm.remove();
}

function muncul(){
  bersih()
  const form = document.getElementById('formnyaaja'); // Cara modern (direkomendasikan)
  form.classList.remove('hide')
  document.getElementById('exampleModalLabel').textContent = 'Tambah Data'
}
const ceckbox = document.getElementById('switchCheckDefault')
const titlecheck = document.getElementById('labelcekbox')

ceckbox.addEventListener('change', function(){
  if(this.checked){
    titlecheck.textContent = 'Dark Mode'
    titlecheck.style.color = 'white'
    alert('aktif') 
  }else{
    titlecheck.textContent = 'Light Mode'
    alert('tidak aktif') 
    titlecheck.style.color = 'black'
  }
})