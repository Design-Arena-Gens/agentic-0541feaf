'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

const MapComponent = dynamic(() => import('./components/Map'), {
  ssr: false,
  loading: () => (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontSize: '24px',
      color: '#333'
    }}>
      Loading map...
    </div>
  ),
});

export default function Home() {
  const [downloadStatus, setDownloadStatus] = useState('');

  const downloadGeoJSON = async () => {
    try {
      const response = await fetch('/iran.geojson');
      const data = await response.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'iran.geojson';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadStatus('Downloaded successfully!');
      setTimeout(() => setDownloadStatus(''), 3000);
    } catch (error) {
      setDownloadStatus('Error downloading file');
      setTimeout(() => setDownloadStatus(''), 3000);
    }
  };

  return (
    <main style={{ height: '100vh', width: '100vw', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        background: 'white',
        padding: '15px 30px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '24px', color: '#333' }}>
          Iran GeoJSON Map
        </h1>
        <button
          onClick={downloadGeoJSON}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0051cc'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0070f3'}
        >
          Download GeoJSON
        </button>
        {downloadStatus && (
          <p style={{ marginTop: '10px', color: '#0070f3', fontSize: '14px' }}>
            {downloadStatus}
          </p>
        )}
      </div>
      <MapComponent />
    </main>
  );
}
