"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Plus, Search, Filter, Eye, Edit3, Trash2, Star, MapPin, DollarSign, Users } from "lucide-react"
import toast from "react-hot-toast"

const ListRooms = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [showFilters, setShowFilters] = useState(false)

  // Mock listings data
  const [listings, setListings] = useState([
    {
      id: 1,
      title: "Modern Studio Near Campus",
      price: 650,
      location: "Downtown University District",
      status: "active",
      views: 124,
      bookings: 3,
      rating: 4.8,
      reviews: 24,
      images: ["/modern-studio-apartment.png"],
      roomType: "Studio",
      amenities: ["Wifi", "AC", "Furnished", "Laundry"],
      description: "Beautiful modern studio apartment just 5 minutes walk from campus.",
      createdAt: "2023-11-15",
      lastUpdated: "2023-12-10",
    },
    {
      id: 2,
      title: "Cozy Double Room with Garden View",
      price: 450,
      location: "Quiet Residential Area",
      status: "active",
      views: 89,
      bookings: 2,
      rating: 4.6,
      reviews: 18,
      images: ["/cozy-double-room-garden-view.jpg"],
      roomType: "Double",
      amenities: ["Wifi", "Kitchen", "Parking", "Garden"],
      description: "Peaceful double room in a quiet neighborhood with beautiful garden views.",
      createdAt: "2023-10-20",
      lastUpdated: "2023-12-05",
    },
    {
      id: 3,
      title: "Budget Single Room",
      price: 350,
      location: "Student Housing Complex",
      status: "inactive",
      views: 45,
      bookings: 1,
      rating: 4.2,
      reviews: 8,
      images: ["/budget-single-room.jpg"],
      roomType: "Single",
      amenities: ["Wifi", "Shared Kitchen", "Study Area"],
      description: "Affordable single room perfect for budget-conscious students.",
      createdAt: "2023-09-10",
      lastUpdated: "2023-11-20",
    },
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-green-400 bg-green-400/10"
      case "inactive":
        return "text-gray-400 bg-gray-400/10"
      case "pending":
        return "text-yellow-400 bg-yellow-400/10"
      default:
        return "text-gray-400 bg-gray-400/10"
    }
  }

  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || listing.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const handleDeleteListing = (listingId) => {
    setListings(listings.filter((listing) => listing.id !== listingId))
    toast.success("Listing deleted successfully")
  }

  const handleToggleStatus = (listingId) => {
    setListings(
      listings.map((listing) =>
        listing.id === listingId
          ? { ...listing, status: listing.status === "active" ? "inactive" : "active" }
          : listing,
      ),
    )
    toast.success("Listing status updated")
  }

  const totalViews = listings.reduce((sum, listing) => sum + listing.views, 0)
  const totalBookings = listings.reduce((sum, listing) => sum + listing.bookings, 0)
  const averageRating = listings.reduce((sum, listing) => sum + listing.rating, 0) / listings.length || 0

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                My <span className="gradient-text">Listings</span>
              </h1>
              <p className="text-gray-400">Manage your property listings and track performance</p>
            </div>
            <Link to="/add-listing">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 md:mt-0 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                <Plus className="w-5 h-5" />
                Add New Listing
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-indigo-400 mb-2">{listings.length}</div>
            <div className="text-gray-400">Total Listings</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">{totalViews}</div>
            <div className="text-gray-400">Total Views</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">{totalBookings}</div>
            <div className="text-gray-400">Total Bookings</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2 flex items-center justify-center gap-1">
              {averageRating.toFixed(1)}
              <Star className="w-6 h-6 text-yellow-500 fill-current" />
            </div>
            <div className="text-gray-400">Average Rating</div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search your listings..."
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium flex items-center gap-2 transition-colors"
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
              className="border-t border-white/10 pt-4"
            >
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Listings Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredListings.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex gap-6">
                {/* Image */}
                <div className="w-1/3">
                  <img
                    src={listing.images[0] || "/placeholder.svg"}
                    alt={listing.title}
                    className="w-full h-32 object-cover rounded-xl"
                  />
                </div>

                {/* Content */}
                <div className="w-2/3">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-white line-clamp-1">{listing.title}</h3>
                    <div className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(listing.status)}`}>
                      {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">{listing.location}</span>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-indigo-400" />
                      <span className="text-indigo-400 font-semibold">${listing.price}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-white text-sm">{listing.rating}</span>
                      <span className="text-gray-400 text-sm">({listing.reviews})</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-white">{listing.views}</div>
                      <div className="text-xs text-gray-400">Views</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white">{listing.bookings}</div>
                      <div className="text-xs text-gray-400">Bookings</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white">{listing.reviews}</div>
                      <div className="text-xs text-gray-400">Reviews</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleToggleStatus(listing.id)}
                      className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        listing.status === "active"
                          ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                          : "bg-green-600 hover:bg-green-700 text-white"
                      }`}
                    >
                      {listing.status === "active" ? "Deactivate" : "Activate"}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteListing(listing.id)}
                      className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
            <div className="glass rounded-2xl p-12">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No listings found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm || filterStatus !== "all"
                  ? "Try adjusting your search or filters"
                  : "Start by creating your first listing"}
              </p>
              <Link to="/add-listing">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Add Your First Listing
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ListRooms

























// "use client"

// import { useState } from "react"
// import { Link, useNavigate } from "react-router-dom"
// import { motion } from "framer-motion"
// import { Plus, Search, Filter, Eye, Edit3, Trash2, Star, MapPin, DollarSign, Users } from "lucide-react"
// import toast from "react-hot-toast"
// import ProfileCard from "../components/ProfileCard"

// const ListRooms = () => {
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filterStatus, setFilterStatus] = useState("all")
//   const [showFilters, setShowFilters] = useState(false)
//   const navigate = useNavigate();

//   // Mock listings data
//   const [listings, setListings] = useState([
//     {
//       id: 1,
//       title: "Modern Studio Near Campus",
//       price: 650,
//       location: "Downtown University District",
//       status: "active",
//       views: 124,
//       bookings: 3,
//       rating: 4.8,
//       reviews: 24,
//       images: ["/modern-studio-apartment.png"],
//       roomType: "Studio",
//       amenities: ["Wifi", "AC", "Furnished", "Laundry"],
//       description: "Beautiful modern studio apartment just 5 minutes walk from campus.",
//       createdAt: "2023-11-15",
//       lastUpdated: "2023-12-10",
//     },
//     {
//       id: 2,
//       title: "Cozy Double Room with Garden View",
//       price: 450,
//       location: "Quiet Residential Area",
//       status: "active",
//       views: 89,
//       bookings: 2,
//       rating: 4.6,
//       reviews: 18,
//       images: ["/cozy-double-room-garden-view.jpg"],
//       roomType: "Double",
//       amenities: ["Wifi", "Kitchen", "Parking", "Garden"],
//       description: "Peaceful double room in a quiet neighborhood with beautiful garden views.",
//       createdAt: "2023-10-20",
//       lastUpdated: "2023-12-05",
//     },
//     {
//       id: 3,
//       title: "Budget Single Room",
//       price: 350,
//       location: "Student Housing Complex",
//       status: "inactive",
//       views: 45,
//       bookings: 1,
//       rating: 4.2,
//       reviews: 8,
//       images: ["/budget-single-room.jpg"],
//       roomType: "Single",
//       amenities: ["Wifi", "Shared Kitchen", "Study Area"],
//       description: "Affordable single room perfect for budget-conscious students.",
//       createdAt: "2023-09-10",
//       lastUpdated: "2023-11-20",
//     },
//   ])

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "active":
//         return "text-green-400 bg-green-400/10"
//       case "inactive":
//         return "text-gray-400 bg-gray-400/10"
//       case "pending":
//         return "text-yellow-400 bg-yellow-400/10"
//       default:
//         return "text-gray-400 bg-gray-400/10"
//     }
//   }

//   const filteredListings = listings.filter((listing) => {
//     const matchesSearch =
//       listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       listing.location.toLowerCase().includes(searchTerm.toLowerCase())

//     const matchesStatus = filterStatus === "all" || listing.status === filterStatus

//     return matchesSearch && matchesStatus
//   })

//   const handleDeleteListing = (listingId) => {
//     setListings(listings.filter((listing) => listing.id !== listingId))
//     toast.success("Listing deleted successfully")
//   }

//   const handleToggleStatus = (listingId) => {
//     setListings(
//       listings.map((listing) =>
//         listing.id === listingId
//           ? { ...listing, status: listing.status === "active" ? "inactive" : "active" }
//           : listing,
//       ),
//     )
//     toast.success("Listing status updated")
//   }

//   const totalViews = listings.reduce((sum, listing) => sum + listing.views, 0)
//   const totalBookings = listings.reduce((sum, listing) => sum + listing.bookings, 0)
//   const averageRating = listings.reduce((sum, listing) => sum + listing.rating, 0) / listings.length || 0

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-7xl mx-auto px-4">
//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//             <div>
//               <h1 className="text-4xl md:text-5xl font-bold mb-4">
//                 My <span className="gradient-text">Listings</span>
//               </h1>
//               <p className="text-gray-400">Manage your property listings and track performance</p>
//             </div>
//             <Link to="/add-listing">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="mt-4 md:mt-0 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
//               >
//                 <Plus className="w-5 h-5" />
//                 Add New Listing
//               </motion.button>
//             </Link>
//           </div>
//         </motion.div>

//         {/* Stats and Profile Card */}
//         <div className="grid lg:grid-cols-3 gap-8 mb-8">
//           <div className="lg:col-span-2">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.1 }}
//               className="grid md:grid-cols-2 gap-6"
//             >
//               <div className="glass rounded-2xl p-6 text-center">
//                 <div className="text-3xl font-bold text-indigo-400 mb-2">{listings.length}</div>
//                 <div className="text-gray-400">Total Listings</div>
//               </div>
//               <div className="glass rounded-2xl p-6 text-center">
//                 <div className="text-3xl font-bold text-green-400 mb-2">{totalViews}</div>
//                 <div className="text-gray-400">Total Views</div>
//               </div>
//               <div className="glass rounded-2xl p-6 text-center">
//                 <div className="text-3xl font-bold text-purple-400 mb-2">{totalBookings}</div>
//                 <div className="text-gray-400">Total Bookings</div>
//               </div>
//               <div className="glass rounded-2xl p-6 text-center">
//                 <div className="text-3xl font-bold text-yellow-400 mb-2 flex items-center justify-center gap-1">
//                   {averageRating.toFixed(1)}
//                   <Star className="w-6 h-6 text-yellow-500 fill-current" />
//                 </div>
//                 <div className="text-gray-400">Average Rating</div>
//               </div>
//             </motion.div>
//           </div>
//           <div className="lg:col-span-1 flex items-center justify-center">
//             <ProfileCard
//               name="Javi A. Torres"
//               title="Property Owner"
//               handle="javicodes"
//               status="Online"
//               contactText="Contact Me"
//               avatarUrl="/professional-developer-portrait.png"
//               showUserInfo={true}
//               enableTilt={true}
//               enableMobileTilt={false}
//               onContactClick={() => console.log('Contact clicked')}
//             />
//           </div>
//         </div>


//         {/* Search and Filters */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="glass rounded-2xl p-6 mb-8"
//         >
//           <div className="flex flex-col md:flex-row gap-4 mb-4">
//             <div className="flex-1 relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 placeholder="Search your listings..."
//                 className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//               />
//             </div>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowFilters(!showFilters)}
//               className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium flex items-center gap-2 transition-colors"
//             >
//               <Filter className="w-5 h-5" />
//               Filters
//             </motion.button>
//           </div>

//           {showFilters && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               className="border-t border-white/10 pt-4"
//             >
//               <div className="grid md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
//                   <select
//                     value={filterStatus}
//                     onChange={(e) => setFilterStatus(e.target.value)}
//                     className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                   >
//                     <option value="all">All Status</option>
//                     <option value="active">Active</option>
//                     <option value="inactive">Inactive</option>
//                     <option value="pending">Pending</option>
//                   </select>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </motion.div>

//         {/* Listings Grid */}
//         <div className="grid lg:grid-cols-2 gap-6">
//           {filteredListings.map((listing, index) => (
//             <motion.div
//               key={listing.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
//             >
//               <div className="flex gap-6">
//                 {/* Image */}
//                 <div className="w-1/3">
//                   <img
//                     src={listing.images[0] || "/placeholder.svg"}
//                     alt={listing.title}
//                     className="w-full h-32 object-cover rounded-xl"
//                   />
//                 </div>

//                 {/* Content */}
//                 <div className="w-2/3">
//                   <div className="flex items-start justify-between mb-3">
//                     <h3 className="text-lg font-bold text-white line-clamp-1">{listing.title}</h3>
//                     <div className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(listing.status)}`}>
//                       {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2 mb-2">
//                     <MapPin className="w-4 h-4 text-gray-400" />
//                     <span className="text-gray-300 text-sm">{listing.location}</span>
//                   </div>

//                   <div className="flex items-center gap-4 mb-3">
//                     <div className="flex items-center gap-1">
//                       <DollarSign className="w-4 h-4 text-indigo-400" />
//                       <span className="text-indigo-400 font-semibold">${listing.price}</span>
//                     </div>
//                     <div className="flex items-center gap-1">
//                       <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                       <span className="text-white text-sm">{listing.rating}</span>
//                       <span className="text-gray-400 text-sm">({listing.reviews})</span>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-3 gap-4 mb-4 text-center">
//                     <div>
//                       <div className="text-lg font-bold text-white">{listing.views}</div>
//                       <div className="text-xs text-gray-400">Views</div>
//                     </div>
//                     <div>
//                       <div className="text-lg font-bold text-white">{listing.bookings}</div>
//                       <div className="text-xs text-gray-400">Bookings</div>
//                     </div>
//                     <div>
//                       <div className="text-lg font-bold text-white">{listing.reviews}</div>
//                       <div className="text-xs text-gray-400">Reviews</div>
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="flex gap-2">
//                     <motion.button
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       onClick={() => navigate(`/room/${listing.id}`)}
//                       className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
//                     >
//                       <Eye className="w-4 h-4" />
//                       View
//                     </motion.button>
//                     <motion.button
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       onClick={() => navigate(`/edit-listing/${listing.id}`)}
//                       className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
//                     >
//                       <Edit3 className="w-4 h-4" />
//                       Edit
//                     </motion.button>
//                     <motion.button
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       onClick={() => handleToggleStatus(listing.id)}
//                       className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//                         listing.status === "active"
//                           ? "bg-yellow-600 hover:bg-yellow-700 text-white"
//                           : "bg-green-600 hover:bg-green-700 text-white"
//                       }`}
//                     >
//                       {listing.status === "active" ? "Deactivate" : "Activate"}
//                     </motion.button>
//                     <motion.button
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       onClick={() => handleDeleteListing(listing.id)}
//                       className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
//                     >
//                       <Trash2 className="w-4 h-4" />
//                     </motion.button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {filteredListings.length === 0 && (
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
//             <div className="glass rounded-2xl p-12">
//               <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-xl font-semibold text-white mb-2">No listings found</h3>
//               <p className="text-gray-400 mb-6">
//                 {searchTerm || filterStatus !== "all"
//                   ? "Try adjusting your search or filters"
//                   : "Start by creating your first listing"}
//               </p>
//               <Link to="/add-listing">
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
//                 >
//                   Add Your First Listing
//                 </motion.button>
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default ListRooms