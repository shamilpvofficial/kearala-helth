"use client";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import { clinics, type Clinic } from "@/lib/clinics";
import "leaflet/dist/leaflet.css";
const greenIcon = new L.DivIcon({className:"clinic-marker",html:'<span></span>',iconSize:[22,22],iconAnchor:[11,11]});
const youIcon = new L.DivIcon({className:"you-marker",html:'<span></span>',iconSize:[18,18],iconAnchor:[9,9]});
function Fly({target}:{target:[number,number]}) { const map=useMap(); const [lat,lng]=target; useEffect(()=>{map.flyTo([lat,lng],Math.max(map.getZoom(),8),{duration:1.4});},[map,lat,lng]); return null; }
export default function ClinicMap({selected,position,onSelect}:{selected:Clinic;position:{lat:number;lng:number};onSelect:(c:Clinic)=>void}) {
 const dest:[number,number]=[selected.lat,selected.lng], you:[number,number]=[position.lat,position.lng];
 return <div className="map-wrap"><MapContainer center={dest} zoom={7} scrollWheelZoom={false} className="h-full min-h-[350px] w-full"><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Fly target={dest}/>{clinics.map(c=><Marker key={c.id} position={[c.lat,c.lng]} icon={greenIcon} eventHandlers={{click:()=>onSelect(c)}}><Popup><strong>{c.name}</strong><br/>{c.city}<br/><button onClick={()=>onSelect(c)}>Select clinic</button></Popup></Marker>)}<Marker position={you} icon={youIcon}><Popup>Your location</Popup></Marker><Polyline positions={[you,dest]} pathOptions={{color:"#12a64b",weight:4,dashArray:"10 10",className:"route-line"}}/></MapContainer></div>;
}



