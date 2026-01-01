import { useEffect, useRef } from 'react'

const OpenStreetMapComponent = ({ coordinates, rooms = [], height = "300px" }) => {
  const mapRef = useRef(null)
  
  useEffect(() => {
    // Load Leaflet CSS and JS
    const loadLeaflet = async () => {
      if (window.L) {
        initMap()
        return
      }
      
      // Load CSS
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      document.head.appendChild(link)
      
      // Load JS
      const script = document.createElement('script')
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
      script.onload = initMap
      document.head.appendChild(script)
    }
    
    const initMap = () => {
      const map = window.L.map(mapRef.current).setView(coordinates, 14)
      
      // Add tile layer (dark theme)
      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map)
      
      // Custom marker icon
      const customIcon = window.L.divIcon({
        html: '<div style="background-color: #ec4899; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white;"></div>',
        iconSize: [20, 20],
        className: 'custom-marker'
      })
      
      // Add markers for rooms
      rooms.forEach(room => {
        window.L.marker(room.coordinates, { icon: customIcon })
          .addTo(map)
          .bindPopup(room.title)
      })
      
      // Add main marker
      const mainIcon = window.L.divIcon({
        html: '<div style="background-color: #ec4899; width: 30px; height: 30px; border-radius: 50%; border: 4px solid white;"></div>',
        iconSize: [30, 30],
        className: 'custom-marker-main'
      })
      
      window.L.marker(coordinates, { icon: mainIcon })
        .addTo(map)
        .bindPopup('Selected Location')
    }
    
    loadLeaflet()
    
    return () => {
      if (mapRef.current && window.L) {
        mapRef.current._leaflet_id && window.L.map(mapRef.current).remove()
      }
    }
  }, [coordinates, rooms])
  
  return <div ref={mapRef} style={{ width: '100%', height, borderRadius: '1rem' }} />
}

export default OpenStreetMapComponent