import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

export default function ParentDashboard() {
  const [position, setPosition] = useState([12.9716, 77.5946]);

  useEffect(() => {
    let isMounted = true;

    const fetchLocation = async () => {
      try {
        const res = await axios.get("/api/bus/location");
        const { latitude, longitude } = res.data;

        if (isMounted && Number.isFinite(latitude) && Number.isFinite(longitude)) {
          setPosition([latitude, longitude]);
        }
      } catch (error) {
        console.error("Failed to fetch bus location", error);
      }
    };

    fetchLocation();
    const intervalId = setInterval(fetchLocation, 5000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="h-screen w-full relative">
      <div className="absolute top-4 left-4 z-[1000] bg-slate-800 p-4 rounded shadow-lg border border-yellow-500">
        <h1 className="text-xl font-bold text-yellow-400">Parent View</h1>
        <p className="text-sm text-gray-300">Live bus location updates every 5s</p>
      </div>
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} />
      </MapContainer>
    </div>
  );
}
