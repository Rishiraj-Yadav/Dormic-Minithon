"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit3,
  Save,
  X,
  Camera,
  Star,
  Home,
  DollarSign,
} from "lucide-react"

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [avatar, setAvatar] = useState(null)

  const [formData, setFormData] = useState({
    name: user?.profile?.name || user?.name || "",
    email: user?.email || "",
    phone: user?.profile?.phone || "",
    bio: user?.profile?.bio || "",
    location: user?.profile?.location || "",
    budget: user?.profile?.preferences?.budget || "",
    roomType: user?.profile?.preferences?.roomType || "",
    amenities: user?.profile?.preferences?.amenities || [],
  })

  // Load avatar from localStorage on mount
  useEffect(() => {
    const savedAvatar = localStorage.getItem("profile_avatar")
    if (savedAvatar) {
      setAvatar(savedAvatar)
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAmenityToggle = (amenity) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }))
  }

  const handleSave = () => {
    const profileUpdate = {
      name: formData.name,
      phone: formData.phone,
      bio: formData.bio,
      location: formData.location,
    }

    if (user.role === "renter") {
      profileUpdate.preferences = {
        budget: formData.budget,
        roomType: formData.roomType,
        amenities: formData.amenities,
      }
    }

    updateProfile(profileUpdate)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user?.profile?.name || user?.name || "",
      email: user?.email || "",
      phone: user?.profile?.phone || "",
      bio: user?.profile?.bio || "",
      location: user?.profile?.location || "",
      budget: user?.profile?.preferences?.budget || "",
      roomType: user?.profile?.preferences?.roomType || "",
      amenities: user?.profile?.preferences?.amenities || [],
    })
    setIsEditing(false)
  }

  // Handle avatar upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatar(reader.result)
        localStorage.setItem("profile_avatar", reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const availableAmenities = [
    "WiFi",
    "AC",
    "Parking",
    "Laundry",
    "Kitchen",
    "Gym",
    "Pool",
    "Security",
    "Furnished",
    "Pet-friendly",
  ]

  const roomTypes = ["Single", "Double", "Suite", "Studio", "Shared"]

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Profile</span>
          </h1>
          <p className="text-gray-400">
            {user?.role === "owner"
              ? "Manage your property listings and profile"
              : "Customize your preferences and profile"}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-2xl p-6 text-center">
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : user?.profile?.avatar ? (
                    <img
                      src={user.profile.avatar || "/placeholder.svg"}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-white" />
                  )}
                </div>
                <label className="absolute bottom-2 right-2 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors cursor-pointer">
                  <Camera className="w-4 h-4 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarUpload}
                  />
                </label>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">
                {user?.profile?.name || user?.name}
              </h2>
              <p className="text-indigo-400 font-medium mb-4 capitalize">
                {user?.role === "owner" ? "Property Owner" : "Student/Renter"}
              </p>

              {user?.role === "owner" && (
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">
                      {user?.profile?.preferences?.totalListings || 0}
                    </div>
                    <div className="text-sm text-gray-400">Listings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white flex items-center justify-center">
                      {user?.profile?.preferences?.rating || 0}
                      <Star className="w-4 h-4 text-yellow-500 ml-1" />
                    </div>
                    <div className="text-sm text-gray-400">Rating</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Profile Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">
                  Profile Information
                </h3>
                {!isEditing ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Profile
                  </motion.button>
                ) : (
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </motion.button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Basic Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                        {user?.profile?.name || user?.name || "Not provided"}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address
                    </label>
                    <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400">
                      {user?.email}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="Enter your phone number"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                        {user?.profile?.phone || "Not provided"}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Location
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="Enter your location"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                        {user?.profile?.location || "Not provided"}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    About Me
                  </label>
                  {isEditing ? (
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  ) : (
                    <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white min-h-[100px]">
                      {user?.profile?.bio || "No bio provided"}
                    </div>
                  )}
                </div>

                {/* Renter Preferences */}
                {user?.role === "renter" && (
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-xl font-semibold text-white mb-4">
                      Housing Preferences
                    </h4>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <DollarSign className="w-4 h-4 inline mr-2" />
                          Budget Range
                        </label>
                        {isEditing ? (
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                          >
                            <option value="">Select budget range</option>
                            <option value="$300-500">$300 - $500</option>
                            <option value="$500-800">$500 - $800</option>
                            <option value="$800-1200">$800 - $1200</option>
                            <option value="$1200+">$1200+</option>
                          </select>
                        ) : (
                          <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                            {user?.profile?.preferences?.budget ||
                              "Not specified"}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <Home className="w-4 h-4 inline mr-2" />
                          Preferred Room Type
                        </label>
                        {isEditing ? (
                          <select
                            name="roomType"
                            value={formData.roomType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                          >
                            <option value="">Select room type</option>
                            {roomTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                            {user?.profile?.preferences?.roomType ||
                              "Not specified"}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Amenities */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Preferred Amenities
                      </label>
                      {isEditing ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {availableAmenities.map((amenity) => (
                            <motion.button
                              key={amenity}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              type="button"
                              onClick={() => handleAmenityToggle(amenity)}
                              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                formData.amenities.includes(amenity)
                                  ? "bg-indigo-600 text-white"
                                  : "bg-white/5 text-gray-300 hover:bg-white/10"
                              }`}
                            >
                              {amenity}
                            </motion.button>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {user?.profile?.preferences?.amenities?.length > 0 ? (
                            user.profile.preferences.amenities.map((amenity) => (
                              <span
                                key={amenity}
                                className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm"
                              >
                                {amenity}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-400">
                              No preferences specified
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Profile
