import React from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

// Custom dark theme for the map
const mapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#263c3f' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#6b9a76' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#38414e' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#212a37' }] },
  { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#9ca5b3' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#746855' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#1f2835' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#f3d19c' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#2f3948' }] },
  { featureType: 'transit.station', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#17263c' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#515c6d' }] },
  { featureType: 'water', elementType: 'labels.text.stroke', stylers: [{ color: '#17263c' }] },
];

const GoogleMapComponent = ({ coordinates, rooms = [], height = "300px" }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "AIzaSyA-3UmIr_D-BMRn0DsUzixr5NqECG-TWPk" // Your API key
  });

  const containerStyle = {
    width: '100%',
    height: height,
    borderRadius: '1rem',
  };

  const center = {
    lat: coordinates[0],
    lng: coordinates[1],
  };

  const roomMarkerIcon = {
    path: 'M-10,0a10,10 0 1,0 20,0a10,10 0 1,0 -20,0',
    fillColor: '#ec4899',
    fillOpacity: 1,
    strokeColor: 'white',
    strokeWeight: 2,
    scale: 1,
  };
  
  const mainMarkerIcon = {
    ...roomMarkerIcon,
    scale: 1.5,
  };

  if (!isLoaded) {
    return <div style={containerStyle} className="bg-gray-800 flex items-center justify-center text-white">Loading Map...</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={14}
      options={{
        styles: mapStyles,
        disableDefaultUI: true,
      }}
    >
      {rooms.map(room => (
        <Marker
          key={room.id}
          position={{ lat: room.coordinates[0], lng: room.coordinates[1] }}
          icon={roomMarkerIcon}
          title={room.title}
        />
      ))}
      <Marker
        position={center}
        icon={mainMarkerIcon}
        title={'Selected Location'}
      />
    </GoogleMap>
  );
};

export default GoogleMapComponent;