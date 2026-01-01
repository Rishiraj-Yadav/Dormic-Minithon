// "use client"

// import { useState } from "react"
// import { motion } from "framer-motion"
// import { 
//   ArrowLeft, 
//   MapPin, 
//   Star, 
//   Wifi, 
//   Car, 
//   Utensils, 
//   Dumbbell, 
//   Shield, 
//   Heart, 
//   Share2,
//   Calendar,
//   Users,
//   Bed,
//   Bath,
//   Square,
//   Phone,
//   MessageCircle
// } from "lucide-react"
// import CircularGallery from './CircularGallery'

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
//         className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 max-w-md w-full shadow-2xl"
//       >
//         <h3 className="text-2xl font-bold text-gray-900 mb-6">Book {room?.title}</h3>
        
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
//             <input 
//               type="date" 
//               value={checkIn}
//               onChange={(e) => setCheckIn(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
//             <input 
//               type="date" 
//               value={checkOut}
//               onChange={(e) => setCheckOut(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
//             <select 
//               value={guests}
//               onChange={(e) => setGuests(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//             >
//               {[1,2,3,4].map(num => (
//                 <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
//               ))}
//             </select>
//           </div>
          
//           <div className="bg-gray-50 p-4 rounded-xl">
//             <div className="flex justify-between items-center">
//               <span className="text-gray-700">Total Amount:</span>
//               <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
//                 ${room?.price}
//               </span>
//             </div>
//           </div>
//         </div>
        
//         <div className="flex gap-3 mt-8">
//           <button 
//             onClick={onClose}
//             className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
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

// const RoomDetails = ({ roomId, onBack }) => {
//   const navigate = onBack || (() => window.history.back())
//   const id = roomId || "1"
//   const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
//   const [isLiked, setIsLiked] = useState(false)
  
//   const room = {
//     id: parseInt(id) || 1,
//     title: "Modern Studio Near Campus",
//     price: 650,
//     location: "Downtown University District",
//     coordinates: [40.7128, -74.006],
//     rating: 4.8,
//     reviews: 24,
//     images: [
//       "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
//       "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
//       "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
//       "https://images.unsplash.com/photo-1493663284031-b7e3aaa4cab7?w=800&h=600&fit=crop",
//       "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
//       "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&h=600&fit=crop",
//     ],
//     imageLabels: ["Main Room", "Bedroom", "Kitchen", "Living Area", "Bathroom", "Hall"],
//     amenities: ["Wifi", "AC", "Furnished", "Laundry", "Parking", "Kitchen", "Gym"],
//     roomType: "Studio",
//     size: "450 sq ft",
//     bedrooms: 1,
//     bathrooms: 1,
//     maxGuests: 2,
//     description: "Beautiful modern studio apartment just 5 minutes walk from campus. Fully furnished with all amenities included.",
//     detailedDescription: "This stunning studio apartment offers the perfect blend of comfort and convenience for students. Located in the heart of the university district, you'll be just a 5-minute walk from campus. The space is fully furnished with modern amenities and features a well-equipped kitchenette, comfortable sleeping area, and dedicated study space. The building offers additional amenities including a fitness center, laundry facilities, and secure parking.",
//     owner: {
//       name: "Sarah Johnson",
//       rating: 4.9,
//       reviews: 47,
//       joinedYear: "2019",
//       phone: "+1 (555) 123-4567",
//       email: "sarah.johnson@email.com",
//       responseRate: "98%",
//       responseTime: "Within 1 hour"
//     },
//     rules: [
//       "No smoking inside the property",
//       "No pets allowed", 
//       "Quiet hours: 10 PM - 8 AM",
//       "Maximum 2 guests at a time",
//       "Check-in: 3:00 PM - 9:00 PM",
//       "Check-out: Before 11:00 AM"
//     ],
//     nearbyPlaces: [
//       { name: "University Campus", distance: "0.1 miles", type: "Education" },
//       { name: "Central Library", distance: "0.3 miles", type: "Education" },
//       { name: "Grocery Store", distance: "0.2 miles", type: "Shopping" },
//       { name: "Bus Station", distance: "0.1 miles", type: "Transport" },
//       { name: "Coffee Shop", distance: "0.1 miles", type: "Food" },
//     ]
//   }

//   const amenityIcons = {
//     Wifi: <Wifi className="w-5 h-5" />,
//     Parking: <Car className="w-5 h-5" />,
//     Kitchen: <Utensils className="w-5 h-5" />,
//     Gym: <Dumbbell className="w-5 h-5" />,
//     Security: <Shield className="w-5 h-5" />,
//     AC: <div className="w-5 h-5 bg-blue-500 rounded-full" />,
//     Furnished: <Bed className="w-5 h-5" />,
//     Laundry: <div className="w-5 h-5 bg-blue-500 rounded-sm" />,
//   }

//   const galleryItems = room.images.map((image, index) => ({
//     image,
//     text: room.imageLabels[index]
//   }))

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 py-8">
//       <div className="max-w-7xl mx-auto px-4">
//         <motion.button
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-white hover:text-fuchsia-400 mb-6 transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5" />
//           Back to Search
//         </motion.button>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8"
//         >
//           <div>
//             <h1 className="text-4xl font-bold text-white mb-4">{room.title}</h1>
//             <div className="flex items-center gap-4 text-gray-300 mb-4">
//               <div className="flex items-center gap-1">
//                 <Star className="w-5 h-5 text-yellow-500 fill-current" />
//                 <span className="font-medium">{room.rating}</span>
//                 <span>({room.reviews} reviews)</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <MapPin className="w-5 h-5 text-gray-400" />
//                 <span>{room.location}</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="flex items-center gap-3">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setIsLiked(!isLiked)}
//               className={`p-3 rounded-xl transition-colors ${
//                 isLiked ? "bg-pink-500 text-white" : "bg-white/10 text-white hover:bg-white/20"
//               }`}
//             >
//               <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
//             </motion.button>
            
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
//             >
//               <Share2 className="w-5 h-5" />
//             </motion.button>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="mb-8"
//         >
//           <CircularGallery
//             items={galleryItems}
//             bend={3}
//             textColor="#ffffff"
//             borderRadius={0.05}
//             font="bold 30px Figtree"
//             scrollSpeed={2}
//             scrollEase={0.05}
//           />
//         </motion.div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2 space-y-8">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//               className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
//             >
//               <div className="flex items-center gap-8 mb-6">
//                 <div className="flex items-center gap-2">
//                   <Square className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-900 font-medium">{room.size}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Bed className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-900 font-medium">{room.bedrooms} Bedroom</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Bath className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-900 font-medium">{room.bathrooms} Bathroom</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Users className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-900 font-medium">Up to {room.maxGuests} guests</span>
//                 </div>
//               </div>
              
//               <h3 className="text-xl font-bold text-gray-900 mb-4">About this place</h3>
//               <p className="text-gray-700 leading-relaxed">{room.detailedDescription}</p>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3 }}
//               className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
//             >
//               <h3 className="text-xl font-bold text-gray-900 mb-6">Amenities</h3>
//               <div className="grid md:grid-cols-2 gap-4">
//                 {room.amenities.map((amenity) => (
//                   <div key={amenity} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
//                     <div className="text-fuchsia-600">
//                       {amenityIcons[amenity] || <div className="w-5 h-5 bg-gray-400 rounded" />}
//                     </div>
//                     <span className="text-gray-900 font-medium">{amenity}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
//             >
//               <h3 className="text-xl font-bold text-gray-900 mb-6">House Rules</h3>
//               <div className="space-y-3">
//                 {room.rules.map((rule, index) => (
//                   <div key={index} className="flex items-start gap-3">
//                     <div className="w-2 h-2 bg-fuchsia-600 rounded-full mt-2 flex-shrink-0" />
//                     <span className="text-gray-700">{rule}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.5 }}
//               className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
//             >
//               <h3 className="text-xl font-bold text-gray-900 mb-6">Nearby Places</h3>
//               <div className="space-y-4">
//                 {room.nearbyPlaces.map((place, index) => (
//                   <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
//                     <div>
//                       <div className="font-medium text-gray-900">{place.name}</div>
//                       <div className="text-sm text-gray-600">{place.type}</div>
//                     </div>
//                     <div className="text-fuchsia-600 font-medium">{place.distance}</div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>

//           <div className="lg:col-span-1">
//             <div className="sticky top-8 space-y-6">
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.6 }}
//                 className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-fuchsia-200/60 rounded-3xl p-6 shadow-2xl shadow-fuchsia-500/10"
//               >
//                 <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-purple-500/5 rounded-3xl"></div>
//                 <div className="relative z-10">
//                   <div className="flex items-center justify-between mb-6">
//                     <div className="text-3xl font-bold bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
//                       ${room.price}
//                     </div>
//                     <div className="text-sm text-gray-600">per month</div>
//                   </div>
                  
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     onClick={() => setIsBookingModalOpen(true)}
//                     className="w-full py-4 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-2xl font-semibold shadow-xl shadow-fuchsia-500/30 hover:shadow-2xl hover:shadow-fuchsia-500/40 transition-all duration-300 mb-4"
//                   >
//                     Book This Room
//                   </motion.button>
                  
//                   <p className="text-center text-sm text-gray-600">You won't be charged yet</p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.7 }}
//                 className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-2xl"
//               >
//                 <h3 className="text-lg font-bold text-gray-900 mb-4">Your Host</h3>
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
//                     {room.owner.name.split(' ').map(n => n[0]).join('')}
//                   </div>
//                   <div>
//                     <div className="font-bold text-gray-900">{room.owner.name}</div>
//                     <div className="flex items-center gap-1 text-sm text-gray-600">
//                       <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                       {room.owner.rating} ({room.owner.reviews} reviews)
//                     </div>
//                     <div className="text-sm text-gray-600">Host since {room.owner.joinedYear}</div>
//                   </div>
//                 </div>
                
//                 <div className="space-y-2 mb-6">
//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Response rate:</span>
//                     <span className="text-gray-900 font-medium">{room.owner.responseRate}</span>
//                   </div>
//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Response time:</span>
//                     <span className="text-gray-900 font-medium">{room.owner.responseTime}</span>
//                   </div>
//                 </div>
                
//                 <div className="flex gap-2">
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex-1 flex items-center justify-center gap-2 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl font-medium transition-colors"
//                   >
//                     <MessageCircle className="w-4 h-4" />
//                     Message
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors"
//                   >
//                     <Phone className="w-4 h-4" />
//                     Call
//                   </motion.button>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.8 }}
//                 className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-2xl"
//               >
//                 <h3 className="text-lg font-bold text-gray-900 mb-4">Location</h3>
//                 <div className="h-64 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
//                   <div className="text-center text-gray-600">
//                     <MapPin className="w-12 h-12 mx-auto mb-2 text-fuchsia-500" />
//                     <p className="text-sm font-medium">Interactive Map</p>
//                     <p className="text-xs text-gray-500">Exact location shown after booking</p>
//                   </div>
//                 </div>
//                 <p className="text-sm text-gray-600 mt-3">{room.location}</p>
//               </motion.div>
//             </div>
//           </div>
//         </div>

//         <BookingModal
//           isOpen={isBookingModalOpen}
//           onClose={() => setIsBookingModalOpen(false)}
//           room={room}
//         />
//       </div>
//     </div>
//   )
// }

// export default RoomDetails





















"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  MapPin,
  Star,
  Wifi,
  Car,
  Utensils,
  Dumbbell,
  Shield,
  Heart,
  Share2,
  Calendar,
  Users,
  Bed,
  Bath,
  Square,
  Phone,
  MessageCircle
} from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import CircularGallery from './CircularGallery'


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
        className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 max-w-md w-full shadow-2xl"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Book {room?.title}</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            >
              {[1, 2, 3, 4].map(num => (
                <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Total Amount:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                ${room?.price}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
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

const RoomDetails = ({ roomId, onBack }) => {
  const navigate = onBack || (() => window.history.back())
  const id = roomId || "1"
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const room = {
    id: parseInt(id) || 1,
    title: "Modern Studio Near Campus",
    price: 650,
    location: "Downtown University District",
    coordinates: [40.7128, -74.006],
    rating: 4.8,
    reviews: 24,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493663284031-b7e3aaa4cab7?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&h=600&fit=crop",
    ],
    imageLabels: ["Main Room", "Bedroom", "Kitchen", "Living Area", "Bathroom", "Hall"],
    amenities: ["Wifi", "AC", "Furnished", "Laundry", "Parking", "Kitchen", "Gym"],
    roomType: "Studio",
    size: "450 sq ft",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    description: "Beautiful modern studio apartment just 5 minutes walk from campus. Fully furnished with all amenities included.",
    detailedDescription: "This stunning studio apartment offers the perfect blend of comfort and convenience for students. Located in the heart of the university district, you'll be just a 5-minute walk from campus. The space is fully furnished with modern amenities and features a well-equipped kitchenette, comfortable sleeping area, and dedicated study space. The building offers additional amenities including a fitness center, laundry facilities, and secure parking.",
    owner: {
      name: "Sarah Johnson",
      rating: 4.9,
      reviews: 47,
      joinedYear: "2019",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@email.com",
      responseRate: "98%",
      responseTime: "Within 1 hour"
    },
    rules: [
      "No smoking inside the property",
      "No pets allowed",
      "Quiet hours: 10 PM - 8 AM",
      "Maximum 2 guests at a time",
      "Check-in: 3:00 PM - 9:00 PM",
      "Check-out: Before 11:00 AM"
    ],
    nearbyPlaces: [
      { name: "University Campus", distance: "0.1 miles", type: "Education" },
      { name: "Central Library", distance: "0.3 miles", type: "Education" },
      { name: "Grocery Store", distance: "0.2 miles", type: "Shopping" },
      { name: "Bus Station", distance: "0.1 miles", type: "Transport" },
      { name: "Coffee Shop", distance: "0.1 miles", type: "Food" },
    ]
  }

  const amenityIcons = {
    Wifi: <Wifi className="w-5 h-5" />,
    Parking: <Car className="w-5 h-5" />,
    Kitchen: <Utensils className="w-5 h-5" />,
    Gym: <Dumbbell className="w-5 h-5" />,
    Security: <Shield className="w-5 h-5" />,
    AC: <div className="w-5 h-5 bg-blue-500 rounded-full" />,
    Furnished: <Bed className="w-5 h-5" />,
    Laundry: <div className="w-5 h-5 bg-blue-500 rounded-sm" />,
  }

  const galleryItems = room.images.map((image, index) => ({
    image,
    text: room.imageLabels[index]
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white hover:text-fuchsia-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Search
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-4">{room.title}</h1>
            <div className="flex items-center gap-4 text-gray-300 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-medium">{room.rating}</span>
                <span>({room.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span>{room.location}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLiked(!isLiked)}
              className={`p-3 rounded-xl transition-colors ${
                isLiked ? "bg-pink-500 text-white" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            font="bold 30px Figtree"
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex items-center gap-8 mb-6">
                <div className="flex items-center gap-2">
                  <Square className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900 font-medium">{room.size}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900 font-medium">{room.bedrooms} Bedroom</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900 font-medium">{room.bathrooms} Bathroom</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900 font-medium">Up to {room.maxGuests} guests</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">About this place</h3>
              <p className="text-gray-700 leading-relaxed">{room.detailedDescription}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Amenities</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {room.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="text-fuchsia-600">
                      {amenityIcons[amenity] || <div className="w-5 h-5 bg-gray-400 rounded" />}
                    </div>
                    <span className="text-gray-900 font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">House Rules</h3>
              <div className="space-y-3">
                {room.rules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-fuchsia-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{rule}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Nearby Places</h3>
              <div className="space-y-4">
                {room.nearbyPlaces.map((place, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-medium text-gray-900">{place.name}</div>
                      <div className="text-sm text-gray-600">{place.type}</div>
                    </div>
                    <div className="text-fuchsia-600 font-medium">{place.distance}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-fuchsia-200/60 rounded-3xl p-6 shadow-2xl shadow-fuchsia-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-purple-500/5 rounded-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                      ${room.price}
                    </div>
                    <div className="text-sm text-gray-600">per month</div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsBookingModalOpen(true)}
                    className="w-full py-4 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-700 hover:to-purple-700 text-white rounded-2xl font-semibold shadow-xl shadow-fuchsia-500/30 hover:shadow-2xl hover:shadow-fuchsia-500/40 transition-all duration-300 mb-4"
                  >
                    Book This Room
                  </motion.button>

                  <p className="text-center text-sm text-gray-600">You won't be charged yet</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-2xl"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Your Host</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {room.owner.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{room.owner.name}</div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      {room.owner.rating} ({room.owner.reviews} reviews)
                    </div>
                    <div className="text-sm text-gray-600">Host since {room.owner.joinedYear}</div>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Response rate:</span>
                    <span className="text-gray-900 font-medium">{room.owner.responseRate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Response time:</span>
                    <span className="text-gray-900 font-medium">{room.owner.responseTime}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to="/contact-owner"
                    state={{ owner: room.owner, roomTitle: room.title }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl font-medium transition-colors cursor-target"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-2xl"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Location</h3>
                <div className="h-64 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <MapPin className="w-12 h-12 mx-auto mb-2 text-fuchsia-500" />
                    <p className="text-sm font-medium">Interactive Map</p>
                    <p className="text-xs text-gray-500">Exact location shown after booking</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">{room.location}</p>
              </motion.div>
            </div>
          </div>
        </div>

        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          room={room}
        />
      </div>
    </div>
  )
}

export default RoomDetails