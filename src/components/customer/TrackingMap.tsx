'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Booking, EmployeeLocation } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const employeeIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), { animate: true });
  }, [lat, lng, map]);
  return null;
}

interface Props {
  location: EmployeeLocation;
  booking: Booking | null;
  /** When true, popup copy reflects the employee viewing their own position. */
  isSelfView?: boolean;
}

export default function TrackingMap({
  location,
  booking,
  isSelfView = false,
}: Props) {
  return (
    <MapContainer
      center={[location.latitude, location.longitude]}
      zoom={15}
      className="h-full w-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <RecenterMap lat={location.latitude} lng={location.longitude} />
      <Marker
        position={[location.latitude, location.longitude]}
        icon={employeeIcon}
      >
        <Popup>
          <strong>{location.employee?.name}</strong>
          <br />
          {isSelfView
            ? 'Your live position (visible to the customer)'
            : `${booking?.service.name ?? 'Service'} — on the way`}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
