const daftarAnime = document.querySelector('.daftaranime')
const form = document.getElementById('formnyaaja')
const inputsearch = document.getElementById('inputSearch')
let dataGlobal = []

inputsearch.addEventListener('input',function(){
    const cari = this.value.toLowerCase()
    const filterData = dataGlobal.filter(data => data.title.toLowerCase().includes(cari))
    ambilData(filterData)
})
// mengambil data dari api
function ambilDataDariApi() {
  fetch('/api/anime/episodes', { cache: "no-store" })
      .then(response => response.json())
      .then(data => {
        dataGlobal = data;
          ambilData(dataGlobal)
      })
      .catch(error => console.error('Error:', error));
}

document.getElementById('cover_image').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const preview = document.getElementById('imagePreview');
            preview.src = event.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
  
    // Dapatkan elemen dengan error handling
    const getElement = (id) => {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Element dengan ID "${id}" tidak ditemukan`);
      return el;
  };
  
  try {
      // Dapatkan nilai input
      const title = getElement('title').value;
      const description = getElement('description').value;
      const status = getElement('status').value;
      const coverImage = getElement('cover_image').files[0];
      
      // Validasi input
      if (!title || !description || !status) {
          throw new Error('Harap isi semua field');
      }
  
      // Lanjutkan dengan FormData
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('status', status);
      if (coverImage) formData.append('cover_image', coverImage);
  
      // Kirim ke server
      const response = await fetch('/api/anime', {
        method: 'POST',
        headers: {
          'Accept': 'application/json', // Tambahkan ini
          // 'Content-Type': 'application/json' // Hanya untuk JSON, bukan FormData
        },
        body: formData
      });
  
      if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Gagal menambahkan anime');
      }
  
      const result = await response.json();
      alert(`Anime berhasil ditambahkan! ID: ${result.id}`);
      // Reset form
      form.reset();
      document.getElementById('imagePreview').src = '';
      document.getElementById('imagePreview').style.display = 'none';
      ambilDataDariApi()
      
  } catch (error) {
      console.error('Error:', error);
      alert(`Error: ${error.message}`);
  }
    
  });
  function ambilData(hasil) {
    // 1. Proses data dan format tanggal
    const processedData = hasil.map(anime => {
        const releaseDate = new Date(anime.release_date);
        return {
            ...anime,
            formatted_date: releaseDate.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }),
            timestamp: releaseDate.getTime()
        };
    });

    // 2. Urutkan dari terbaru ke terlama
    processedData.sort((a, b) => b.timestamp - a.timestamp);

    // 3. Dapatkan container utama
    
    daftarAnime.innerHTML = ''; // Kosongkan container

    // 4. Generate HTML untuk setiap anime
    processedData.forEach(anime => {
        // Buat container anime
        const animeItem = document.createElement('li');
        animeItem.style.backgroundColor = '#23272b';
        animeItem.style.marginBottom = '10px';
        animeItem.style.borderRadius = '12px';
        animeItem.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
        animeItem.style.border = 'none';
        animeItem.classList.add('list-group-item', 'd-flex', 'align-items-center', 'justify-content-between', 'bg-dark', 'text-light');
        
        // Buat daftar episode
        const episodeList = anime.episodes.map(epi => `
            <li class="list-group-item bg-dark text-white">
                ${anime.title} episode ke ${epi.episode_number}. Durasi: ${epi.duration} menit
            </li>
        `).join('');
        
        // Isi konten anime
        animeItem.innerHTML = `
            <div class="d-flex align-items-center flex-grow-1">
                <img src="${anime.cover_image}" alt="${anime.title}" 
                     style="width:50px; height:75px; object-fit:cover; margin-right:16px; border-radius:8px; box-shadow:0 1px 4px rgba(0,0,0,0.12);">
                <div class="flex-grow-1">
                    <div style="font-size:1.1em; font-weight:600; color:#fff;">${anime.title}</div>
                    <div style="font-size:0.95em; color:#b0b0b0;">
                        Total episode: <span style="color:#0dcaf0; font-weight:500;">${anime.episodes.length}</span>
                    </div>
                    <div style="color:white;">Rilis: ${anime.formatted_date}</div>
                    
                    <ul class="list-group mt-2">
                        ${episodeList}
                    </ul>
                </div>
            </div>
            <a href="tambahEpisode.html?anime_id=${anime.id}&nama=${encodeURIComponent(anime.title)}" 
               class="btn btn-primary align-self-start" 
               style="font-weight:500; border-radius:8px; padding:6px 18px;">
                + Tambah Episode
            </a>
        `;
        
        daftarAnime.appendChild(animeItem);
    });
}
  
  
ambilDataDariApi()