let dataGlobal = []
const kontenList = document.getElementById("disinimasuk");

const searchInput = document.getElementById("inputSearch");


searchInput.addEventListener("input", function () {
    const searchInput = this.value.toLowerCase();
    const folterData = dataGlobal.filter(anime => anime.title.toLowerCase().includes(searchInput));
    daftarList(folterData);
})

function ambilDataDariApi(){
    fetch('/api/anime')
    .then(response => response.json())
    .then(data => {
        dataGlobal = data;
        daftarList(dataGlobal);
    })
    .catch(error => {
        console.error('Error fetching data:', error); 
    })
}

ambilDataDariApi();

function daftarList(hasil) {
    // Kosongkan konten yang sudah ada
    kontenList.innerHTML = '';
    
    hasil.forEach((anime, index) => {
        const card = `
        <li class="list-group-item d-flex align-items-center bg-dark text-light">
            <span class="badge bg-primary me-3">${index + 1}</span>
            <div class="flex-grow-1">${anime.title}</div>
        </li>`;
        kontenList.innerHTML += card;
    });
}