'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function SetViewOnLoad({ geoJsonData }: { geoJsonData: any }) {
  const map = useMap();

  useEffect(() => {
    if (geoJsonData) {
      const geoJsonLayer = L.geoJSON(geoJsonData);
      const bounds = geoJsonLayer.getBounds();
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, geoJsonData]);

  return null;
}

export default function Map() {
  const [iranGeoJSON, setIranGeoJSON] = useState<any>(null);

  useEffect(() => {
    fetch('/iran.geojson')
      .then(res => res.json())
      .then(data => setIranGeoJSON(data));
  }, []);

  const style = {
    fillColor: '#3388ff',
    weight: 2,
    opacity: 1,
    color: '#2c5aa0',
    fillOpacity: 0.5
  };

  const onEachFeature = (feature: any, layer: any) => {
    if (feature.properties) {
      const props = feature.properties;
      const popupContent = `
        <div style="font-family: Arial, sans-serif;">
          <h3 style="margin: 0 0 10px 0; color: #333;">${props.name_long}</h3>
          <p style="margin: 5px 0;"><strong>ISO Code:</strong> ${props.iso_a3}</p>
          <p style="margin: 5px 0;"><strong>Population (est.):</strong> ${props.pop_est?.toLocaleString()}</p>
          <p style="margin: 5px 0;"><strong>Continent:</strong> ${props.continent}</p>
          <p style="margin: 5px 0;"><strong>Subregion:</strong> ${props.subregion}</p>
        </div>
      `;
      layer.bindPopup(popupContent);
    }
  };

  if (!iranGeoJSON) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>Loading GeoJSON...</div>;
  }

  return (
    <MapContainer
      center={[32.4279, 53.6880]}
      zoom={5}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON
        data={iranGeoJSON}
        style={style}
        onEachFeature={onEachFeature}
      />
      <SetViewOnLoad geoJsonData={iranGeoJSON} />
    </MapContainer>
  );
}
