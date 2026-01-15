const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('anime_id');
const description = document.getElementById('deskripsi');
const listgrup = document.querySelector('.list-group');

function getAnimeById(id) {
    fetch(`api/anime/episodes/${id}`)
        .then(response => response.json())
        .then(detailanime => { animedetail(detailanime) })
        .catch(error => { console.error('Error:', error) });
}

function animedetail(hasil){
    description.innerHTML = '';
    const judul = document.createElement('h4');
    judul.style.color = 'white';
    judul.textContent = hasil.title;
    const keterangan =document.createElement('p')
    keterangan.style.color = 'white'
    keterangan.textContent= hasil.description
    const img =document.createElement('img')
    img.src=hasil.cover_image
    img.style.height = '100px'
    description.appendChild(img)
    description.appendChild(judul);
    description.appendChild(keterangan)

    listgrup.innerHTML = '';
    hasil.episodes.forEach((episode,index) => {
        index++;
        const list = document.createElement('li');
        list.classList.add("list-group-item", "bg-dark", "text-white", "text-decoration-none");
        list.innerHTML =  `<a href="link.html?episode_link=${episode.episode_id}&title=${hasil.title}&episode=${episode.episode_number}" style="text-decoration:none; display:flex; align-items:center; gap:10px;">
            <span style="background:#007bff; color:white; padding:6px 14px; border-radius:50%; font-weight:bold; font-size:1.1em; display:inline-block; margin-right:10px; box-shadow:0 2px 6px rgba(0,0,0,0.1);">${index}</span>
            <span style="color:white; font-weight:500;">${hasil.title} Episode ${episode.episode_number}</span>
        </a>`;
        listgrup.appendChild(list);
        console.log(episode.title);
    });
}

getAnimeById(id);
