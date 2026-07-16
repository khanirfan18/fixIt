import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import {useState} from 'react'
export function MapView() {

const [position, setPosition] = useState(null)
const map = useMapEvents

    return (
        <div className="flex flex-col items-center mt-15">
        <MapContainer center={[51.505, -0.09]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "500px", width: "50%" }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
            <Marker position={[51.505, -0.09]}>
                <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
                </Popup>
            </Marker>
        </MapContainer> 
        </div>
    )
}