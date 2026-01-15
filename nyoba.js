import { useState, useEffect } from 'react';

function ArticleRenderer() {
  const [data, setData] = useState([]); // Default array kosong
  const [loading, setLoading] = useState(false); // Boolean, bukan string
  const [error, setError] = useState(null); // Null sebagai default

  useEffect(() => {
    setLoading(true); // Mulai loading
    fetch('https://api.example.com/posts/1')
      .then(response => {
        if (!response.ok) throw new Error('Network error');
        return response.json();
      })
      .then(data => {
        setData(data); // Asumsi API return array/object langsung
      })
      .catch(error => setError(error.message)) // Simpan pesan error
      .finally(() => setLoading(false)); // Berhenti loading
  }, []);

  // Handle loading & error
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>No data found</p>;

  // Render data (asumsi `data` adalah array)
  return (
    <div>
      {data.map((d, index) => (
        <div key={index}> {/* Wajib ada key! */}
          <p>{d.nama}</p>
          <p>{d.alamat}</p>
        </div>
      ))}
    </div>
  );
}

export default ArticleRenderer;