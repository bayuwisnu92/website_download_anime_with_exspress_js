const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('anime_id');
const form =document.getElementById('formnyaaja')

document.addEventListener('DOMContentLoaded', function() {
    const namaAnime = urlParams.get('nama');
    const judulnya = document.querySelector('.judulnya');
    judulnya.textContent = `tambah episode anime ${namaAnime}`;
});

// tambah episode
console.log(form)

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const formData = new FormData(form); // Lebih sederhana
        formData.append('anime_id', id);
        
        const response = await fetch(`/api/anime/${id}/episodes`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to add episode');
        }

        alert('Episode berhasil ditambahkan!');
        form.reset(); // Reset seluruh form
        document.getElementById('imagePreview').style.display = 'none';
        // Redirect dengan membawa anime_id jika diperlukan
        window.location.href = `tambahEpisode.html?anime_id=${id}`;
    } catch (error) {
        console.error('Error:', error);
        alert(`Error: ${error.message}`);
    }
});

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