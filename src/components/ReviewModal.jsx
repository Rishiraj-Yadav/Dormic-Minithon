"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Star, Camera, Upload } from "lucide-react"
import toast from "react-hot-toast"

const ReviewModal = ({ isOpen, onClose, booking }) => {
  const [reviewData, setReviewData] = useState({
    rating: 0,
    title: "",
    comment: "",
    images: [],
    categories: {
      cleanliness: 0,
      communication: 0,
      location: 0,
      value: 0,
    },
  })

  const [hoveredRating, setHoveredRating] = useState(0)
  const [hoveredCategory, setHoveredCategory] = useState("")

  const handleRatingClick = (rating, category = null) => {
    if (category) {
      setReviewData((prev) => ({
        ...prev,
        categories: { ...prev.categories, [category]: rating },
      }))
    } else {
      setReviewData((prev) => ({ ...prev, rating }))
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setReviewData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    const imageUrls = files.map((file) => URL.createObjectURL(file))
    setReviewData((prev) => ({
      ...prev,
      images: [...prev.images, ...imageUrls],
    }))
  }

  const removeImage = (index) => {
    setReviewData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = () => {
    if (reviewData.rating === 0) {
      toast.error("Please provide an overall rating")
      return
    }
    if (!reviewData.comment.trim()) {
      toast.error("Please write a review comment")
      return
    }

    toast.success("Review submitted successfully!")
    onClose()
    setReviewData({
      rating: 0,
      title: "",
      comment: "",
      images: [],
      categories: { cleanliness: 0, communication: 0, location: 0, value: 0 },
    })
  }

  const renderStars = (rating, onHover, onLeave, onClick, size = "w-8 h-8") => {
    return Array.from({ length: 5 }, (_, i) => (
      <motion.button
        key={i}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onMouseEnter={() => onHover && onHover(i + 1)}
        onMouseLeave={() => onLeave && onLeave()}
        onClick={() => onClick(i + 1)}
        className={`${size} transition-colors ${
          i < rating ? "text-yellow-500 fill-current" : "text-gray-400 hover:text-yellow-400"
        }`}
      >
        <Star className="w-full h-full" />
      </motion.button>
    ))
  }

  const categories = [
    { key: "cleanliness", label: "Cleanliness" },
    { key: "communication", label: "Communication" },
    { key: "location", label: "Location" },
    { key: "value", label: "Value for Money" },
  ]

  if (!isOpen || !booking) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Write a Review</h2>
              <p className="text-gray-400">{booking.roomTitle}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Overall Rating */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white mb-4">Overall Rating</h3>
              <div className="flex items-center justify-center gap-2 mb-2">
                {renderStars(
                  hoveredRating || reviewData.rating,
                  setHoveredRating,
                  () => setHoveredRating(0),
                  (rating) => handleRatingClick(rating),
                )}
              </div>
              <p className="text-sm text-gray-400">
                {reviewData.rating > 0 && (
                  <>
                    {reviewData.rating === 1 && "Poor"}
                    {reviewData.rating === 2 && "Fair"}
                    {reviewData.rating === 3 && "Good"}
                    {reviewData.rating === 4 && "Very Good"}
                    {reviewData.rating === 5 && "Excellent"}
                  </>
                )}
              </p>
            </div>

            {/* Category Ratings */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Rate Different Aspects</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {categories.map((category) => (
                  <div key={category.key} className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{category.label}</span>
                      <span className="text-sm text-gray-400">{reviewData.categories[category.key]}/5</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {renderStars(
                        hoveredCategory === category.key ? hoveredRating : reviewData.categories[category.key],
                        (rating) => {
                          setHoveredCategory(category.key)
                          setHoveredRating(rating)
                        },
                        () => {
                          setHoveredCategory("")
                          setHoveredRating(0)
                        },
                        (rating) => handleRatingClick(rating, category.key),
                        "w-5 h-5",
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Title */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Review Title (Optional)</label>
              <input
                type="text"
                name="title"
                value={reviewData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="Summarize your experience"
              />
            </div>

            {/* Review Comment */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Review *</label>
              <textarea
                name="comment"
                value={reviewData.comment}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                placeholder="Share your experience with future guests..."
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Add Photos (Optional)</label>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-300 text-sm mb-3">Add photos to your review</p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="review-images"
                />
                <label
                  htmlFor="review-images"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  Choose Photos
                </label>
              </div>

              {reviewData.images.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {reviewData.images.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Review ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 w-6 h-6 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t border-white/10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
              >
                Submit Review
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ReviewModal
