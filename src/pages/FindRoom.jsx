// "use client"

// import  React, { useState, useRef, useEffect } from "react"
// import { motion, useScroll, useTransform } from "framer-motion"
// import { Search, Filter, MapPin, Star, Wifi, Car, Utensils, Dumbbell, Shield, Heart, Eye } from "lucide-react"
// import GoogleMapComponent from "../components/GoogleMapComponent"

// // --- Booking Modal ---
// const BookingModal = ({ isOpen, onClose, room }) => {
//   const [checkIn, setCheckIn] = useState("")
//   const [checkOut, setCheckOut] = useState("")
//   const [guests, setGuests] = useState(1)

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 border border-fuchsia-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl"
//       >
//         <h3 className="text-2xl font-bold text-white mb-6">Book {room?.title}</h3>
        
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-400 mb-2">Check-in Date</label>
//             <input 
//               type="date" 
//               value={checkIn}
//               onChange={(e) => setCheckIn(e.target.value)}
//               className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-400 mb-2">Check-out Date</label>
//             <input 
//               type="date" 
//               value={checkOut}
//               onChange={(e) => setCheckOut(e.target.value)}
//               className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-400 mb-2">Number of Guests</label>
//             <select 
//               value={guests}
//               onChange={(e) => setGuests(e.target.value)}
//               className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//             >
//               {[1,2,3,4].map(num => (
//                 <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
//               ))}
//             </select>
//           </div>
          
//           <div className="bg-gray-800/50 p-4 rounded-xl">
//             <div className="flex justify-between items-center">
//               <span className="text-gray-300">Total Amount:</span>
//               <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
//                 ${room?.price}
//               </span>
//             </div>
//           </div>
//         </div>
        
//         <div className="flex gap-3 mt-8">
//           <button 
//             onClick={onClose}
//             className="flex-1 py-3 border border-gray-600 text-gray-300 rounded-xl font-semibold hover:bg-gray-700/50 transition-colors"
//           >
//             Cancel
//           </button>
//           <button 
//             onClick={onClose}
//             className="flex-1 py-3 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg"
//           >
//             Book Now
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// // --- Scroll Stack Animation Components ---
// const Stack = ({ children }) => {
//   const ref = useRef(null)
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   })

//   return (
//     <div ref={ref} className="lg:col-span-2 space-y-6">
//       {React.Children.map(children, (child, i) => {
//         const start = i / React.Children.count(children)
//         const end = start + 1 / React.Children.count(children)
//         return (
//           <Card key={i} progress={scrollYProgress} range={[start, end]}>
//             {child}
//           </Card>
//         )
//       })}
//     </div>
//   )
// }

// const Card = ({ children, progress, range }) => {
//   const scale = useTransform(progress, [range[0], range[1]], [1, 0.85])
//   return (
//     <motion.div style={{ scale }} className="sticky top-24">
//       {children}
//     </motion.div>
//   )
// }

// // --- Main Page Component ---
// const FindRoom = () => {
//   const [selectedRoom, setSelectedRoom] = useState(null)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filters, setFilters] = useState({
//     priceRange: "",
//     roomType: "",
//     amenities: [],
//   })
//   const [showFilters, setShowFilters] = useState(false)
//   const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)

//   const rooms = [
//     {
//       id: 1,
//       title: "Modern Studio Near Campus",
//       price: 650,
//       location: "Downtown University District",
//       coordinates: [40.7128, -74.006],
//       rating: 4.8,
//       reviews: 24,
//       images: ["/modern-studio-apartment.png"],
//       amenities: ["Wifi", "AC", "Furnished", "Laundry"],
//       roomType: "Studio",
//       description: "Beautiful modern studio apartment just 5 minutes walk from campus. Fully furnished with all amenities included.",
//       owner: { name: "Sarah Johnson", rating: 4.9 }
//     },
//     {
//       id: 2,
//       title: "Cozy Double Room with Garden View",
//       price: 450,
//       location: "Quiet Residential Area",
//       coordinates: [40.7589, -73.9851],
//       rating: 4.6,
//       reviews: 18,
//       images: ["/cozy-double-room-garden-view.jpg"],
//       amenities: ["Wifi", "Kitchen", "Parking", "Garden"],
//       roomType: "Double",
//       description: "Peaceful double room in a quiet neighborhood with beautiful garden views.",
//       owner: { name: "Mike Chen", rating: 4.7 }
//     },
//     {
//       id: 3,
//       title: "Luxury Suite with Gym Access",
//       price: 850,
//       location: "Premium Student Complex",
//       coordinates: [40.7505, -73.9934],
//       rating: 4.9,
//       reviews: 31,
//       images: ["/luxury-student-suite-gym.jpg"],
//       amenities: ["Wifi", "Gym", "Pool", "Security", "Furnished"],
//       roomType: "Suite",
//       description: "Premium suite in a luxury student complex with access to gym, pool, and 24/7 security.",
//       owner: { name: "Alex Rodriguez", rating: 5.0 }
//     },
//     {
//       id: 4,
//       title: "Affordable Single Room",
//       price: 350,
//       location: "Student Hub Area",
//       coordinates: [40.7295, -73.9965],
//       rating: 4.3,
//       reviews: 15,
//       images: ["/budget-single-room.jpg"],
//       amenities: ["Wifi", "Furnished"],
//       roomType: "Single",
//       description: "A budget-friendly option for students, located in the heart of the student hub.",
//       owner: { name: "John Doe", rating: 4.5 }
//     },
//     {
//       id: 5,
//       title: "Spacious Loft Apartment",
//       price: 950,
//       location: "Artistic District",
//       coordinates: [40.7215, -73.9985],
//       rating: 4.9,
//       reviews: 42,
//       images: ["/modern-studio-apartment.png"],
//       amenities: ["Wifi", "AC", "Kitchen", "Laundry"],
//       roomType: "Suite",
//       description: "A stylish and spacious loft, perfect for those who want a creative environment.",
//       owner: { name: "Jane Smith", rating: 4.8 }
//     },
//   ]

//   const amenityIcons = {
//     Wifi: <Wifi className="w-4 h-4" />,
//     Parking: <Car className="w-4 h-4" />,
//     Kitchen: <Utensils className="w-4 h-4" />,
//     Gym: <Dumbbell className="w-4 h-4" />,
//     Security: <Shield className="w-4 h-4" />,
//   }

//   const filteredRooms = rooms.filter((room) => {
//     const matchesSearch =
//       room.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
//       room.location.toLowerCase().includes(searchTerm.toLowerCase())
//     const matchesPrice =
//       !filters.priceRange ||
//       (filters.priceRange === "300-500" && room.price >= 300 && room.price <= 500) ||
//       (filters.priceRange === "500-800" && room.price >= 500 && room.price <= 800) ||
//       (filters.priceRange === "800+" && room.price >= 800)
//     const matchesType = !filters.roomType || room.roomType === filters.roomType
//     const matchesAmenities =
//       filters.amenities.length === 0 || 
//       filters.amenities.every((amenity) => room.amenities.includes(amenity))
//     return matchesSearch && matchesPrice && matchesType && matchesAmenities
//   })

//   const handleBookRoom = (room) => {
//     setSelectedRoom(room)
//     setIsBookingModalOpen(true)
//   }

//   const handleToggleAmenity = (amenity) => {
//     setFilters((prev) => ({
//       ...prev,
//       amenities: prev.amenities.includes(amenity)
//         ? prev.amenities.filter((a) => a !== amenity)
//         : [...prev.amenities, amenity],
//     }))
//   }

//   const handleViewRoom = (room) => {
//     // In a real app, you would navigate to the room's detail page
//     console.log("Viewing room:", room.id)
//     setSelectedRoom(room)
//   }

//   return (
//     <div className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
//       <div className="max-w-7xl mx-auto px-4">
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
//             Find Your <span className="bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">Perfect Room</span>
//           </h1>
//           <p className="text-gray-400 text-lg">Discover amazing dormitory spaces near you</p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="relative bg-gray-800/50 backdrop-blur-xl border border-fuchsia-500/30 rounded-3xl p-8 mb-8 shadow-2xl shadow-fuchsia-500/10"
//         >
//           <div className="relative z-10">
//             <div className="flex flex-col md:flex-row gap-4 mb-4">
//               <div className="flex-1 relative">
//                 <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="text"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   placeholder="Search by location or room name..."
//                   className="w-full pl-12 pr-4 py-4 bg-gray-900/80 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all"
//                 />
//               </div>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={() => setShowFilters(!showFilters)}
//                 className="px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-2xl font-semibold flex items-center gap-2 transition-all duration-300 shadow-lg shadow-fuchsia-500/25"
//               >
//                 <Filter className="w-5 h-5" />
//                 Filters
//               </motion.button>
//             </div>

//             {showFilters && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 exit={{ opacity: 0, height: 0 }}
//                 className="border-t border-gray-600/50 pt-6 space-y-4"
//               >
//                 <div className="grid md:grid-cols-3 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-3">Price Range</label>
//                     <select
//                       value={filters.priceRange}
//                       onChange={(e) => setFilters((prev) => ({ ...prev, priceRange: e.target.value }))}
//                       className="w-full px-4 py-3 bg-gray-900/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                     >
//                       <option value="">Any Price</option>
//                       <option value="300-500">$300 - $500</option>
//                       <option value="500-800">$500 - $800</option>
//                       <option value="800+">$800+</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-3">Room Type</label>
//                     <select
//                       value={filters.roomType}
//                       onChange={(e) => setFilters((prev) => ({ ...prev, roomType: e.target.value }))}
//                       className="w-full px-4 py-3 bg-gray-900/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                     >
//                       <option value="">Any Type</option>
//                       <option value="Single">Single</option>
//                       <option value="Double">Double</option>
//                       <option value="Suite">Suite</option>
//                       <option value="Studio">Studio</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-3">Amenities</label>
//                     <div className="flex flex-wrap gap-2">
//                       {["Wifi", "Parking", "Kitchen", "Gym", "Security"].map((amenity) => (
//                         <motion.button
//                           key={amenity}
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.95 }}
//                           onClick={() => handleToggleAmenity(amenity)}
//                           className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
//                             filters.amenities.includes(amenity)
//                               ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg"
//                               : "bg-gray-700/70 text-gray-300 hover:bg-gray-600/70"
//                           }`}
//                         >
//                           {amenity}
//                         </motion.button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </div>
//         </motion.div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           <Stack>
//             {filteredRooms.map((room, index) => (
//               <motion.div
//                 key={room.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.05 }}
//                 className={`relative group cursor-pointer transition-all duration-500 ${
//                   selectedRoom?.id === room.id ? "scale-[1.02]" : "hover:scale-[1.01]"
//                 }`}
//                 onClick={() => setSelectedRoom(room)}
//               >
//                 <div className={`relative bg-gray-800/50 backdrop-blur-xl border rounded-3xl p-8 shadow-2xl transition-all duration-500 ${
//                   selectedRoom?.id === room.id 
//                     ? "border-fuchsia-400 shadow-fuchsia-500/20" 
//                     : "border-gray-700 hover:border-fuchsia-500/60 hover:shadow-xl hover:shadow-fuchsia-500/10"
//                 }`}>
//                   <div className="relative z-10">
//                     <div className="flex flex-col md:flex-row gap-6">
//                       <div className="md:w-1/3">
//                         <div className="relative overflow-hidden rounded-2xl shadow-lg">
//                           <img
//                             src={room.images[0]}
//                             alt={room.title}
//                             className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
//                           />
//                           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
//                         </div>
//                       </div>
//                       <div className="md:w-2/3">
//                         <div className="flex items-start justify-between mb-4">
//                           <h3 className="text-xl font-bold text-white">{room.title}</h3>
//                           <div className="text-right">
//                             <div className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
//                               ${room.price}
//                             </div>
//                             <div className="text-sm text-gray-400">per month</div>
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-2 mb-4">
//                           <MapPin className="w-4 h-4 text-gray-500" />
//                           <span className="text-gray-400">{room.location}</span>
//                         </div>
//                         <div className="flex items-center gap-4 mb-4">
//                           <div className="flex items-center gap-1">
//                             <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                             <span className="text-white font-medium">{room.rating}</span>
//                             <span className="text-gray-500">({room.reviews} reviews)</span>
//                           </div>
//                           <span className="px-3 py-1 bg-purple-500/10 text-purple-300 font-medium rounded-full text-sm">
//                             {room.roomType}
//                           </span>
//                         </div>
//                         <p className="text-gray-400 mb-6 line-clamp-2">{room.description}</p>
//                         <div className="flex items-center justify-between">
//                           <div className="flex items-center gap-2">
//                             {room.amenities.slice(0, 4).map((amenity) => (
//                               <div key={amenity} className="flex items-center gap-1 px-3 py-2 bg-gray-700/50 rounded-xl shadow-sm">
//                                 {amenityIcons[amenity] || <div className="w-4 h-4" />}
//                                 <span className="text-xs text-gray-300 font-medium">{amenity}</span>
//                               </div>
//                             ))}
//                           </div>
//                           <div className="flex gap-2">
//                             <motion.button
//                               whileHover={{ scale: 1.1 }}
//                               whileTap={{ scale: 0.9 }}
//                               className="p-3 bg-gray-700/50 hover:bg-pink-500/20 rounded-xl transition-colors shadow-sm"
//                             >
//                               <Heart className="w-5 h-5 text-gray-400 hover:text-pink-400 transition-colors" />
//                             </motion.button>
//                             <motion.button
//                               whileHover={{ scale: 1.1 }}
//                               whileTap={{ scale: 0.9 }}
//                               onClick={(e) => {
//                                 e.stopPropagation()
//                                 handleViewRoom(room)
//                               }}
//                               className="p-3 bg-gradient-to-r from-fuchsia-500 to-purple-500 hover:from-fuchsia-600 hover:to-purple-600 rounded-xl transition-all shadow-lg shadow-fuchsia-500/25"
//                             >
//                               <Eye className="w-5 h-5 text-white" />
//                             </motion.button>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </Stack>

//           <div className="lg:col-span-1">
//             <div className="sticky top-24 space-y-6">
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 className="relative bg-gray-800/50 backdrop-blur-xl border border-fuchsia-500/30 rounded-3xl p-6 shadow-2xl"
//               >
//                 <h3 className="text-lg font-semibold text-white mb-4">Room Locations</h3>
//                 <GoogleMapComponent
//                   coordinates={selectedRoom ? selectedRoom.coordinates : rooms[0].coordinates}
//                   rooms={filteredRooms}
//                   height="300px"
//                 />
//               </motion.div>

//               {selectedRoom && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="relative bg-gray-800/50 backdrop-blur-xl border border-fuchsia-400/50 rounded-3xl p-6 shadow-2xl shadow-fuchsia-500/10"
//                 >
//                   <div className="relative z-10">
//                     <h3 className="text-xl font-bold text-white mb-4">{selectedRoom.title}</h3>
//                     <div className="relative overflow-hidden rounded-2xl shadow-lg mb-4">
//                       <img
//                         src={selectedRoom.images[0]}
//                         alt={selectedRoom.title}
//                         className="w-full h-48 object-cover"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
//                     </div>
//                     <div className="space-y-4">
//                       <div className="flex items-center justify-between">
//                         <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
//                           ${selectedRoom.price}
//                         </span>
//                         <div className="flex items-center gap-1">
//                           <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                           <span className="text-white font-medium">{selectedRoom.rating}</span>
//                         </div>
//                       </div>
//                       <p className="text-gray-400 text-sm">{selectedRoom.description}</p>
//                       <div className="space-y-2">
//                         <h4 className="font-semibold text-white">Amenities</h4>
//                         <div className="flex flex-wrap gap-2">
//                           {selectedRoom.amenities.map((amenity) => (
//                             <span key={amenity} className="px-3 py-1 bg-purple-500/10 text-purple-300 text-xs rounded-lg font-medium">
//                               {amenity}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="border-t border-gray-700 pt-4">
//                         <div className="flex items-center justify-between mb-2">
//                           <span className="text-gray-400">Owner</span>
//                           <span className="text-white font-medium">{selectedRoom.owner.name}</span>
//                         </div>
//                         <div className="flex items-center justify-between">
//                           <span className="text-gray-400">Owner Rating</span>
//                           <div className="flex items-center gap-1">
//                             <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                             <span className="text-white font-medium">{selectedRoom.owner.rating}</span>
//                           </div>
//                         </div>
//                       </div>
//                       <motion.button
//                         whileHover={{ scale: 1.02 }}
//                         whileTap={{ scale: 0.98 }}
//                         onClick={() => handleBookRoom(selectedRoom)}
//                         className="w-full py-4 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-2xl font-semibold shadow-xl shadow-fuchsia-500/30 hover:shadow-2xl hover:shadow-fuchsia-500/40 transition-all duration-300"
//                       >
//                         Book This Room
//                       </motion.button>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </div>
//           </div>
//         </div>

//         <BookingModal
//           isOpen={isBookingModalOpen}
//           onClose={() => setIsBookingModalOpen(false)}
//           room={selectedRoom}
//         />
//       </div>
//     </div>
//   )
// }

// export default FindRoom
"use client"

import React, { useState, useRef, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Search, Filter, MapPin, Star, Wifi, Car, Utensils, Dumbbell, Shield, Heart, Eye, Video } from "lucide-react" // 1. Import Video icon
import GoogleMapComponent from "../components/GoogleMapComponent"
import VideoCall from "../components/VideoCall" // 2. Import VideoCall component
import { useAuth } from "../context/AuthContext" // 3. Import useAuth
import { useNavigate } from "react-router-dom" // Import useNavigate for navigation

// --- Booking Modal ---
const BookingModal = ({ isOpen, onClose, room }) => {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState(1)

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 border border-fuchsia-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl"
      >
        <h3 className="text-2xl font-bold text-white mb-6">Book {room?.title}</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Check-in Date</label>
            <input 
              type="date" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Check-out Date</label>
            <input 
              type="date" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Number of Guests</label>
            <select 
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            >
              {[1,2,3,4].map(num => (
                <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          
          <div className="bg-gray-800/50 p-4 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Total Amount:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
                ${room?.price}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-8">
          <button 
            onClick={onClose}
            className="flex-1 py-3 border border-gray-600 text-gray-300 rounded-xl font-semibold hover:bg-gray-700/50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="flex-1 py-3 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg"
          >
            Book Now
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// --- Scroll Stack Animation Components ---
const Stack = ({ children }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  return (
    <div ref={ref} className="lg:col-span-2 space-y-6">
      {React.Children.map(children, (child, i) => {
        const start = i / React.Children.count(children)
        const end = start + 1 / React.Children.count(children)
        return (
          <Card key={i} progress={scrollYProgress} range={[start, end]}>
            {child}
          </Card>
        )
      })}
    </div>
  )
}

const Card = ({ children, progress, range }) => {
  const scale = useTransform(progress, [range[0], range[1]], [1, 0.85])
  return (
    <motion.div style={{ scale }} className="sticky top-24">
      {children}
    </motion.div>
  )
}

// --- Main Page Component ---
const FindRoom = () => {
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState({
    priceRange: "",
    roomType: "",
    amenities: [],
  })
  const [showFilters, setShowFilters] = useState(false)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [isVideoCallActive, setIsVideoCallActive] = useState(false) // 4. State for video call
  const [roomForCall, setRoomForCall] = useState(null) // State for the room to call
  const { user } = useAuth() // Get the current user
  const navigate = useNavigate() // Initialize useNavigate for routing

  const rooms = [
    {
      id: 1,
      title: "Modern Studio Near Campus",
      price: 650,
      location: "Downtown University District",
      coordinates: [40.7128, -74.006],
      rating: 4.8,
      reviews: 24,
      images: ["/modern-studio-apartment.png"],
      amenities: ["Wifi", "AC", "Furnished", "Laundry"],
      roomType: "Studio",
      description: "Beautiful modern studio apartment just 5 minutes walk from campus. Fully furnished with all amenities included.",
      owner: { name: "Sarah Johnson", rating: 4.9 }
    },
    {
      id: 2,
      title: "Cozy Double Room with Garden View",
      price: 450,
      location: "Quiet Residential Area",
      coordinates: [40.7589, -73.9851],
      rating: 4.6,
      reviews: 18,
      images: ["/cozy-double-room-garden-view.jpg"],
      amenities: ["Wifi", "Kitchen", "Parking", "Garden"],
      roomType: "Double",
      description: "Peaceful double room in a quiet neighborhood with beautiful garden views.",
      owner: { name: "Mike Chen", rating: 4.7 }
    },
    {
      id: 3,
      title: "Luxury Suite with Gym Access",
      price: 850,
      location: "Premium Student Complex",
      coordinates: [40.7505, -73.9934],
      rating: 4.9,
      reviews: 31,
      images: ["/luxury-student-suite-gym.jpg"],
      amenities: ["Wifi", "Gym", "Pool", "Security", "Furnished"],
      roomType: "Suite",
      description: "Premium suite in a luxury student complex with access to gym, pool, and 24/7 security.",
      owner: { name: "Alex Rodriguez", rating: 5.0 }
    },
    {
      id: 4,
      title: "Affordable Single Room",
      price: 350,
      location: "Student Hub Area",
      coordinates: [40.7295, -73.9965],
      rating: 4.3,
      reviews: 15,
      images: ["/budget-single-room.jpg"],
      amenities: ["Wifi", "Furnished"],
      roomType: "Single",
      description: "A budget-friendly option for students, located in the heart of the student hub.",
      owner: { name: "John Doe", rating: 4.5 }
    },
    {
      id: 5,
      title: "Spacious Loft Apartment",
      price: 950,
      location: "Artistic District",
      coordinates: [40.7215, -73.9985],
      rating: 4.9,
      reviews: 42,
      images: ["/modern-studio-apartment.png"],
      amenities: ["Wifi", "AC", "Kitchen", "Laundry"],
      roomType: "Suite",
      description: "A stylish and spacious loft, perfect for those who want a creative environment.",
      owner: { name: "Jane Smith", rating: 4.8 }
    },
  ]

  const amenityIcons = {
    Wifi: <Wifi className="w-4 h-4" />,
    Parking: <Car className="w-4 h-4" />,
    Kitchen: <Utensils className="w-4 h-4" />,
    Gym: <Dumbbell className="w-4 h-4" />,
    Security: <Shield className="w-4 h-4" />,
  }

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      room.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPrice =
      !filters.priceRange ||
      (filters.priceRange === "300-500" && room.price >= 300 && room.price <= 500) ||
      (filters.priceRange === "500-800" && room.price >= 500 && room.price <= 800) ||
      (filters.priceRange === "800+" && room.price >= 800)
    const matchesType = !filters.roomType || room.roomType === filters.roomType
    const matchesAmenities =
      filters.amenities.length === 0 || 
      filters.amenities.every((amenity) => room.amenities.includes(amenity))
    return matchesSearch && matchesPrice && matchesType && matchesAmenities
  })

  const handleBookRoom = (room) => {
    setSelectedRoom(room)
    setIsBookingModalOpen(true)
  }

  const handleToggleAmenity = (amenity) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }))
  }

  const handleViewRoom = (room) => {
    navigate(`/room/${room.id}`); // Navigate to RoomDetails page with room ID
  }

  // 5. Function to start a video call
  const handleStartVideoCall = (room) => {
    setRoomForCall(room);
    setIsVideoCallActive(true);
  };

  // 6. If a video call is active, render the VideoCall component
  if (isVideoCallActive && roomForCall) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <VideoCall room={roomForCall} user={user} />
        <button
          onClick={() => setIsVideoCallActive(false)}
          className="absolute top-5 right-5 bg-red-600 text-white px-4 py-2 rounded-lg z-50"
        >
          End Call
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Find Your <span className="bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">Perfect Room</span>
          </h1>
          <p className="text-gray-400 text-lg">Discover amazing dormitory spaces near you</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative bg-gray-800/50 backdrop-blur-xl border border-fuchsia-500/30 rounded-3xl p-8 mb-8 shadow-2xl shadow-fuchsia-500/10"
        >
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by location or room name..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-900/80 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className="px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-2xl font-semibold flex items-center gap-2 transition-all duration-300 shadow-lg shadow-fuchsia-500/25"
              >
                <Filter className="w-5 h-5" />
                Filters
              </motion.button>
            </div>

            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-gray-600/50 pt-6 space-y-4"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">Price Range</label>
                    <select
                      value={filters.priceRange}
                      onChange={(e) => setFilters((prev) => ({ ...prev, priceRange: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-900/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    >
                      <option value="">Any Price</option>
                      <option value="300-500">$300 - $500</option>
                      <option value="500-800">$500 - $800</option>
                      <option value="800+">$800+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">Room Type</label>
                    <select
                      value={filters.roomType}
                      onChange={(e) => setFilters((prev) => ({ ...prev, roomType: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-900/80 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    >
                      <option value="">Any Type</option>
                      <option value="Single">Single</option>
                      <option value="Double">Double</option>
                      <option value="Suite">Suite</option>
                      <option value="Studio">Studio</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">Amenities</label>
                    <div className="flex flex-wrap gap-2">
                      {["Wifi", "Parking", "Kitchen", "Gym", "Security"].map((amenity) => (
                        <motion.button
                          key={amenity}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleToggleAmenity(amenity)}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                            filters.amenities.includes(amenity)
                              ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg"
                              : "bg-gray-700/70 text-gray-300 hover:bg-gray-600/70"
                          }`}
                        >
                          {amenity}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Stack>
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`relative group cursor-pointer transition-all duration-500 ${
                  selectedRoom?.id === room.id ? "scale-[1.02]" : "hover:scale-[1.01]"
                }`}
                onClick={() => setSelectedRoom(room)}
              >
                <div className={`relative bg-gray-800/50 backdrop-blur-xl border rounded-3xl p-8 shadow-2xl transition-all duration-500 ${
                  selectedRoom?.id === room.id 
                    ? "border-fuchsia-400 shadow-fuchsia-500/20" 
                    : "border-gray-700 hover:border-fuchsia-500/60 hover:shadow-xl hover:shadow-fuchsia-500/10"
                }`}>
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/3">
                        <div className="relative overflow-hidden rounded-2xl shadow-lg">
                          <img
                            src={room.images[0]}
                            alt={room.title}
                            className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                      </div>
                      <div className="md:w-2/3">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xl font-bold text-white">{room.title}</h3>
                          <div className="text-right">
                            <div className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
                              ${room.price}
                            </div>
                            <div className="text-sm text-gray-400">per month</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-4">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-400">{room.location}</span>
                        </div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-white font-medium">{room.rating}</span>
                            <span className="text-gray-500">({room.reviews} reviews)</span>
                          </div>
                          <span className="px-3 py-1 bg-purple-500/10 text-purple-300 font-medium rounded-full text-sm">
                            {room.roomType}
                          </span>
                        </div>
                        <p className="text-gray-400 mb-6 line-clamp-2">{room.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {room.amenities.slice(0, 4).map((amenity) => (
                              <div key={amenity} className="flex items-center gap-1 px-3 py-2 bg-gray-700/50 rounded-xl shadow-sm">
                                {amenityIcons[amenity] || <div className="w-4 h-4" />}
                                <span className="text-xs text-gray-300 font-medium">{amenity}</span>
                              </div>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            {/* --- 7. VIDEO CALL BUTTON --- */}
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStartVideoCall(room);
                              }}
                              className="p-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl transition-colors shadow-sm"
                            >
                              <Video className="w-5 h-5 text-green-400" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-3 bg-gray-700/50 hover:bg-pink-500/20 rounded-xl transition-colors shadow-sm"
                            >
                              <Heart className="w-5 h-5 text-gray-400 hover:text-pink-400 transition-colors" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewRoom(room);
                              }}
                              className="p-3 bg-gradient-to-r from-fuchsia-500 to-purple-500 hover:from-fuchsia-600 hover:to-purple-600 rounded-xl transition-all shadow-lg shadow-fuchsia-500/25"
                            >
                              <Eye className="w-5 h-5 text-white" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </Stack>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative bg-gray-800/50 backdrop-blur-xl border border-fuchsia-500/30 rounded-3xl p-6 shadow-2xl"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Room Locations</h3>
                <GoogleMapComponent
                  coordinates={selectedRoom ? selectedRoom.coordinates : rooms[0].coordinates}
                  rooms={filteredRooms}
                  height="300px"
                />
              </motion.div>

              {selectedRoom && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative bg-gray-800/50 backdrop-blur-xl border border-fuchsia-400/50 rounded-3xl p-6 shadow-2xl shadow-fuchsia-500/10"
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white mb-4">{selectedRoom.title}</h3>
                    <div className="relative overflow-hidden rounded-2xl shadow-lg mb-4">
                      <img
                        src={selectedRoom.images[0]}
                        alt={selectedRoom.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
                          ${selectedRoom.price}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-white font-medium">{selectedRoom.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm">{selectedRoom.description}</p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-white">Amenities</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedRoom.amenities.map((amenity) => (
                            <span key={amenity} className="px-3 py-1 bg-purple-500/10 text-purple-300 text-xs rounded-lg font-medium">
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="border-t border-gray-700 pt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400">Owner</span>
                          <span className="text-white font-medium">{selectedRoom.owner.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Owner Rating</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-white font-medium">{selectedRoom.owner.rating}</span>
                          </div>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleBookRoom(selectedRoom)}
                        className="w-full py-4 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-2xl font-semibold shadow-xl shadow-fuchsia-500/30 hover:shadow-2xl hover:shadow-fuchsia-500/40 transition-all duration-300"
                      >
                        Book This Room
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          room={selectedRoom}
        />
      </div>
    </div>
  )
}

export default FindRoom