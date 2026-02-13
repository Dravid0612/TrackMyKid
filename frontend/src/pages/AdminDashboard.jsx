import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useState } from "react";
import axios from "axios";
import "leaflet/dist/leaflet.css";

function LocationMarker() {
  const [position, setPosition] = useState(null);
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      axios.post("/api/bus/update-location", {
        latitude: e.latlng.lat,
        longitude: e.latlng.lng
      });
    },
  });
  return position ? <Marker position={position} /> : null;
}

export default function AdminDashboard() {
  return (
    <div className="h-screen w-full relative">
      <div className="absolute top-4 left-4 z-[1000] bg-slate-800 p-4 rounded shadow-lg border border-yellow-500">
          <h1 className="text-xl font-bold text-yellow-400">Admin Control</h1>
          <p className="text-sm text-gray-300">Click map to move bus</p>
      </div>
      <MapContainer center={[12.9716, 77.5946]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker />
      </MapContainer>
    </div>
  );
}
