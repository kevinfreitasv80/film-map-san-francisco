import { useState, useEffect } from "react";
import style from "./Map.module.css";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";

export default function Map() {
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(
          "https://data.sfgov.org/resource/yitu-d5am.json"
        );
        const data = await response.json();

        if (!Array.isArray(data)) {
          console.error("API retornou formato inválido");
          setMarkers([]);
          return;
        }

        const formatted = data
          .filter((el) => el.latitude && el.longitude)
          .map((el) => ({
            geocode: [Number(el.latitude), Number(el.longitude)],
            popUp: `${el.title} - ${el.release_year}`,
          }));

        setMarkers(formatted);
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
      }
    }

    getData();
  }, []);

  const customIcon = new Icon({
    iconUrl:
      "https://cdn3.iconfinder.com/data/icons/user-interface-1-5/34/73-512.png",
    iconSize: [30, 30],
  });

  return (
    <MapContainer
      className={style.container}
      center={[37.7749, -122.4194]}
      zoom={12}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {markers.map((marker, index) => (
        <Marker key={index} position={marker.geocode} icon={customIcon}>
          <Popup>{marker.popUp}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
