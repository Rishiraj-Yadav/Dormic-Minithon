// "use client"

// import { useState } from "react"
// import { motion } from "framer-motion"
// import { Calendar, MapPin, Star, Clock, CheckCircle, XCircle, Edit3, MessageCircle, CreditCard } from "lucide-react"
// import toast from "react-hot-toast"
// import ReviewModal from "../components/ReviewModal"

// const MyBookings = () => {
//   const [activeTab, setActiveTab] = useState("active")
//   const [selectedBookingForReview, setSelectedBookingForReview] = useState(null)
//   const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)

//   // Mock booking data
//   const bookings = [
//     {
//       id: 1,
//       roomTitle: "Modern Studio Near Campus",
//       roomImage: "/modern-studio-apartment.png",
//       owner: "Sarah Johnson",
//       ownerRating: 4.9,
//       price: 650,
//       status: "confirmed",
//       checkIn: "2024-01-15",
//       checkOut: "2024-05-15",
//       location: "Downtown University District",
//       bookingDate: "2023-12-10",
//       amenities: ["Wifi", "AC", "Furnished", "Laundry"],
//     },
//     {
//       id: 2,
//       roomTitle: "Cozy Double Room with Garden View",
//       roomImage: "/cozy-double-room-garden-view.jpg",
//       owner: "Mike Chen",
//       ownerRating: 4.7,
//       price: 450,
//       status: "pending",
//       checkIn: "2024-02-01",
//       checkOut: "2024-06-01",
//       location: "Quiet Residential Area",
//       bookingDate: "2023-12-15",
//       amenities: ["Wifi", "Kitchen", "Parking", "Garden"],
//     },
//     {
//       id: 3,
//       roomTitle: "Budget Single Room",
//       roomImage: "/budget-single-room.jpg",
//       owner: "Lisa Wang",
//       ownerRating: 4.5,
//       price: 350,
//       status: "completed",
//       checkIn: "2023-09-01",
//       checkOut: "2023-12-15",
//       location: "Student Housing Complex",
//       bookingDate: "2023-08-20",
//       amenities: ["Wifi", "Shared Kitchen", "Study Area"],
//     },
//   ]

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "confirmed":
//         return "text-green-400 bg-green-400/10"
//       case "pending":
//         return "text-yellow-400 bg-yellow-400/10"
//       case "completed":
//         return "text-blue-400 bg-blue-400/10"
//       case "cancelled":
//         return "text-red-400 bg-red-400/10"
//       default:
//         return "text-gray-400 bg-gray-400/10"
//     }
//   }

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "confirmed":
//         return <CheckCircle className="w-4 h-4" />
//       case "pending":
//         return <Clock className="w-4 h-4" />
//       case "completed":
//         return <CheckCircle className="w-4 h-4" />
//       case "cancelled":
//         return <XCircle className="w-4 h-4" />
//       default:
//         return <Clock className="w-4 h-4" />
//     }
//   }

//   const filteredBookings = bookings.filter((booking) => {
//     if (activeTab === "active") return ["confirmed", "pending"].includes(booking.status)
//     if (activeTab === "completed") return booking.status === "completed"
//     if (activeTab === "cancelled") return booking.status === "cancelled"
//     return true
//   })

//   const handleCancelBooking = (bookingId) => {
//     toast.success("Booking cancelled successfully")
//   }

//   const handleModifyBooking = (bookingId) => {
//     toast.info("Modification request sent to owner")
//   }

//   const handleContactOwner = (ownerName) => {
//     toast.success(`Message sent to ${ownerName}`)
//   }

//   const handleWriteReview = (booking) => {
//     setSelectedBookingForReview(booking)
//     setIsReviewModalOpen(true)
//   }

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-6xl mx-auto px-4">
//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">
//             My <span className="gradient-text">Bookings</span>
//           </h1>
//           <p className="text-gray-400">Manage your room reservations and bookings</p>
//         </motion.div>

//         {/* Tabs */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="flex justify-center mb-8"
//         >
//           <div className="glass rounded-2xl p-2 flex">
//             {[
//               { id: "active", label: "Active Bookings" },
//               { id: "completed", label: "Completed" },
//               { id: "cancelled", label: "Cancelled" },
//             ].map((tab) => (
//               <motion.button
//                 key={tab.id}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`px-6 py-3 rounded-xl font-medium transition-all ${
//                   activeTab === tab.id ? "bg-indigo-600 text-white" : "text-gray-300 hover:text-white hover:bg-white/5"
//                 }`}
//               >
//                 {tab.label}
//               </motion.button>
//             ))}
//           </div>
//         </motion.div>

//         {/* Bookings List */}
//         <div className="space-y-6">
//           {filteredBookings.length > 0 ? (
//             filteredBookings.map((booking, index) => (
//               <motion.div
//                 key={booking.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
//               >
//                 <div className="flex flex-col lg:flex-row gap-6">
//                   {/* Room Image */}
//                   <div className="lg:w-1/4">
//                     <img
//                       src={booking.roomImage || "/placeholder.svg"}
//                       alt={booking.roomTitle}
//                       className="w-full h-48 lg:h-full object-cover rounded-xl"
//                     />
//                   </div>

//                   {/* Booking Details */}
//                   <div className="lg:w-3/4">
//                     <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
//                       <div>
//                         <h3 className="text-xl font-bold text-white mb-2">{booking.roomTitle}</h3>
//                         <div className="flex items-center gap-2 mb-2">
//                           <MapPin className="w-4 h-4 text-gray-400" />
//                           <span className="text-gray-300">{booking.location}</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <span className="text-gray-300">Owner:</span>
//                           <span className="text-white font-medium">{booking.owner}</span>
//                           <div className="flex items-center gap-1">
//                             <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                             <span className="text-white text-sm">{booking.ownerRating}</span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="mt-4 md:mt-0 text-right">
//                         <div className="text-2xl font-bold text-indigo-400 mb-2">${booking.price}</div>
//                         <div className="text-sm text-gray-400">per month</div>
//                         <div
//                           className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium mt-2 ${getStatusColor(booking.status)}`}
//                         >
//                           {getStatusIcon(booking.status)}
//                           {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Booking Dates */}
//                     <div className="grid md:grid-cols-3 gap-4 mb-4">
//                       <div className="flex items-center gap-2">
//                         <Calendar className="w-4 h-4 text-indigo-400" />
//                         <div>
//                           <div className="text-sm text-gray-400">Check-in</div>
//                           <div className="text-white font-medium">{new Date(booking.checkIn).toLocaleDateString()}</div>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <Calendar className="w-4 h-4 text-indigo-400" />
//                         <div>
//                           <div className="text-sm text-gray-400">Check-out</div>
//                           <div className="text-white font-medium">
//                             {new Date(booking.checkOut).toLocaleDateString()}
//                           </div>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <Clock className="w-4 h-4 text-indigo-400" />
//                         <div>
//                           <div className="text-sm text-gray-400">Booked on</div>
//                           <div className="text-white font-medium">
//                             {new Date(booking.bookingDate).toLocaleDateString()}
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Amenities */}
//                     <div className="mb-6">
//                       <div className="text-sm text-gray-400 mb-2">Amenities</div>
//                       <div className="flex flex-wrap gap-2">
//                         {booking.amenities.map((amenity) => (
//                           <span key={amenity} className="px-2 py-1 bg-indigo-600 text-white text-xs rounded-lg">
//                             {amenity}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex flex-wrap gap-3">
//                       {booking.status === "confirmed" && (
//                         <>
//                           <motion.button
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             onClick={() => handleModifyBooking(booking.id)}
//                             className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
//                           >
//                             <Edit3 className="w-4 h-4" />
//                             Modify
//                           </motion.button>
//                           <motion.button
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             onClick={() => handleCancelBooking(booking.id)}
//                             className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
//                           >
//                             <XCircle className="w-4 h-4" />
//                             Cancel
//                           </motion.button>
//                         </>
//                       )}

//                       {booking.status === "pending" && (
//                         <motion.button
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.95 }}
//                           onClick={() => handleCancelBooking(booking.id)}
//                           className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
//                         >
//                           <XCircle className="w-4 h-4" />
//                           Cancel Request
//                         </motion.button>
//                       )}

//                       <motion.button
//                         whileHover={{ scale: 1.05 }}
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() => handleContactOwner(booking.owner)}
//                         className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
//                       >
//                         <MessageCircle className="w-4 h-4" />
//                         Contact Owner
//                       </motion.button>

//                       {booking.status === "confirmed" && (
//                         <motion.button
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.95 }}
//                           className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
//                         >
//                           <CreditCard className="w-4 h-4" />
//                           Payment Details
//                         </motion.button>
//                       )}

//                       {booking.status === "completed" && (
//                         <motion.button
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.95 }}
//                           onClick={() => handleWriteReview(booking)}
//                           className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-medium transition-colors"
//                         >
//                           <Star className="w-4 h-4" />
//                           Write Review
//                         </motion.button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))
//           ) : (
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
//               <div className="glass rounded-2xl p-12">
//                 <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//                 <h3 className="text-xl font-semibold text-white mb-2">No bookings found</h3>
//                 <p className="text-gray-400 mb-6">
//                   {activeTab === "active" && "You don't have any active bookings at the moment."}
//                   {activeTab === "completed" && "You haven't completed any bookings yet."}
//                   {activeTab === "cancelled" && "You don't have any cancelled bookings."}
//                 </p>
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
//                 >
//                   Find a Room
//                 </motion.button>
//               </div>
//             </motion.div>
//           )}
//         </div>
//       </div>

//       {/* Review Modal */}
//       <ReviewModal
//         isOpen={isReviewModalOpen}
//         onClose={() => setIsReviewModalOpen(false)}
//         booking={selectedBookingForReview}
//       />
//     </div>
//   )
// }

// export default MyBookings























"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { Calendar, MapPin, Star, Clock, CheckCircle, XCircle, Edit3, MessageCircle, CreditCard } from "lucide-react"
import toast from "react-hot-toast"
import ReviewModal from "../components/ReviewModal"

const MyBookings = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("active")
  const [selectedBookingForReview, setSelectedBookingForReview] = useState(null)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)

  // Mock booking data
  const bookings = [
    {
      id: 1,
      roomTitle: "Modern Studio Near Campus",
      roomImage: "/modern-studio-apartment.png",
      owner: { name: "Sarah Johnson", email: "sarah@example.com" },
      ownerRating: 4.9,
      price: 650,
      status: "confirmed",
      checkIn: "2024-01-15",
      checkOut: "2024-05-15",
      location: "Downtown University District",
      bookingDate: "2023-12-10",
      amenities: ["Wifi", "AC", "Furnished", "Laundry"],
    },
    {
      id: 2,
      roomTitle: "Cozy Double Room with Garden View",
      roomImage: "/cozy-double-room-garden-view.jpg",
      owner: { name: "Mike Chen", email: "mike@example.com" },
      ownerRating: 4.7,
      price: 450,
      status: "pending",
      checkIn: "2024-02-01",
      checkOut: "2024-06-01",
      location: "Quiet Residential Area",
      bookingDate: "2023-12-15",
      amenities: ["Wifi", "Kitchen", "Parking", "Garden"],
    },
    {
      id: 3,
      roomTitle: "Budget Single Room",
      roomImage: "/budget-single-room.jpg",
      owner: { name: "Lisa Wang", email: "lisa@example.com" },
      ownerRating: 4.5,
      price: 350,
      status: "completed",
      checkIn: "2023-09-01",
      checkOut: "2023-12-15",
      location: "Student Housing Complex",
      bookingDate: "2023-08-20",
      amenities: ["Wifi", "Shared Kitchen", "Study Area"],
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "text-green-400 bg-green-400/10"
      case "pending":
        return "text-yellow-400 bg-yellow-400/10"
      case "completed":
        return "text-blue-400 bg-blue-400/10"
      case "cancelled":
        return "text-red-400 bg-red-400/10"
      default:
        return "text-gray-400 bg-gray-400/10"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "cancelled":
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === "active") return ["confirmed", "pending"].includes(booking.status)
    if (activeTab === "completed") return booking.status === "completed"
    if (activeTab === "cancelled") return booking.status === "cancelled"
    return true
  })

  const handleCancelBooking = (bookingId) => {
    toast.success("Booking cancelled successfully")
  }

  const handleModifyBooking = (bookingId) => {
    toast.info("Modification request sent to owner")
  }

  const handleWriteReview = (booking) => {
    setSelectedBookingForReview(booking)
    setIsReviewModalOpen(true)
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Bookings</span>
          </h1>
          <p className="text-gray-400">Manage your room reservations and bookings</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="glass rounded-2xl p-2 flex">
            {[
              { id: "active", label: "Active Bookings" },
              { id: "completed", label: "Completed" },
              { id: "cancelled", label: "Cancelled" },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id ? "bg-indigo-600 text-white" : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Bookings List */}
        <div className="space-y-6">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Room Image */}
                  <div className="lg:w-1/4">
                    <img
                      src={booking.roomImage || "/placeholder.svg"}
                      alt={booking.roomTitle}
                      className="w-full h-48 lg:h-full object-cover rounded-xl"
                    />
                  </div>

                  {/* Booking Details */}
                  <div className="lg:w-3/4">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{booking.roomTitle}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300">{booking.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-300">Owner:</span>
                          <span className="text-white font-medium">{booking.owner.name}</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-white text-sm">{booking.ownerRating}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 md:mt-0 text-right">
                        <div className="text-2xl font-bold text-indigo-400 mb-2">${booking.price}</div>
                        <div className="text-sm text-gray-400">per month</div>
                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium mt-2 ${getStatusColor(booking.status)}`}
                        >
                          {getStatusIcon(booking.status)}
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </div>
                      </div>
                    </div>

                    {/* Booking Dates */}
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-indigo-400" />
                        <div>
                          <div className="text-sm text-gray-400">Check-in</div>
                          <div className="text-white font-medium">{new Date(booking.checkIn).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-indigo-400" />
                        <div>
                          <div className="text-sm text-gray-400">Check-out</div>
                          <div className="text-white font-medium">
                            {new Date(booking.checkOut).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-indigo-400" />
                        <div>
                          <div className="text-sm text-gray-400">Booked on</div>
                          <div className="text-white font-medium">
                            {new Date(booking.bookingDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="mb-6">
                      <div className="text-sm text-gray-400 mb-2">Amenities</div>
                      <div className="flex flex-wrap gap-2">
                        {booking.amenities.map((amenity) => (
                          <span key={amenity} className="px-2 py-1 bg-indigo-600 text-white text-xs rounded-lg">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      {booking.status === "confirmed" && (
                        <>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleModifyBooking(booking.id)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                            Modify
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleCancelBooking(booking.id)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                            Cancel
                          </motion.button>
                        </>
                      )}

                      {booking.status === "pending" && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCancelBooking(booking.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          Cancel Request
                        </motion.button>
                      )}

                      <Link
                        to="/contact-owner"
                        state={{ owner: booking.owner, roomTitle: booking.roomTitle }}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Contact Owner
                      </Link>

                      {booking.status === "confirmed" && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
                        >
                          <CreditCard className="w-4 h-4" />
                          Payment Details
                        </motion.button>
                      )}

                      {booking.status === "completed" && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleWriteReview(booking)}
                          className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-medium transition-colors"
                        >
                          <Star className="w-4 h-4" />
                          Write Review
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
              <div className="glass rounded-2xl p-12">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No bookings found</h3>
                <p className="text-gray-400 mb-6">
                  {activeTab === "active" && "You don't have any active bookings at the moment."}
                  {activeTab === "completed" && "You haven't completed any bookings yet."}
                  {activeTab === "cancelled" && "You don't have any cancelled bookings."}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Find a Room
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        booking={selectedBookingForReview}
      />
    </div>
  )
}

export default MyBookings