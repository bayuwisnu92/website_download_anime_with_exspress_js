const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('episode_link');
const title = urlParams.get('title');
const judul = document.getElementById('judul');
judul.textContent = `Link Donwload ${title}`;
const link = document.getElementById('linkdownload');
const episodenya = urlParams.get('episode');


fetch(`/api/anime/downloadLink/${id}`)
  .then(response => response.json())
  .then(hasil => {
    hasil.forEach(item => {
      // buat elemen <a> langsung, bukan <div> pembungkus
      const a = document.createElement('a');
      a.href = item.download_url;
      a.classList.add(
        'list-group-item',
        'list-group-item-action',
        'd-flex',
        'justify-content-between',
        'align-items-center'
      );
      // teks utama
      a.textContent = `${title} episode ${episodenya}`;
      
      // buat badge untuk kualitas
      const badge = document.createElement('span');
      badge.classList.add('badge', 'bg-primary', 'rounded-pill');
      badge.textContent = item.quality;
      
      // lampirkan badge ke dalam <a>
      a.appendChild(badge);
         link.appendChild(a)
      });
   })
