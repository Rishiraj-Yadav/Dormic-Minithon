import { useEffect, useRef } from 'react'

const MapComponent = ({ coordinates, rooms = [], height = "300px" }) => {
  const mapRef = useRef(null)
  
  useEffect(() => {
    // Load Google Maps script
    const loadGoogleMaps = () => {
      if (window.google) {
        initMap()
        return
      }
      
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places`
      script.onload = initMap
      document.head.appendChild(script)
    }
    
    const initMap = () => {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: coordinates[0], lng: coordinates[1] },
        zoom: 14,
        styles: [
          // Dark theme styles
          { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
        ]
      })
      
      // Add markers for rooms
      rooms.forEach(room => {
        new window.google.maps.Marker({
          position: { lat: room.coordinates[0], lng: room.coordinates[1] },
          map: map,
          title: room.title
        })
      })
      
      // Add main marker
      new window.google.maps.Marker({
        position: { lat: coordinates[0], lng: coordinates[1] },
        map: map,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23ec4899"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>',
          scaledSize: new window.google.maps.Size(40, 40)
        }
      })
    }
    
    loadGoogleMaps()
  }, [coordinates, rooms])
  
  return <div ref={mapRef} style={{ width: '100%', height, borderRadius: '1rem' }} />
}

export default MapComponent