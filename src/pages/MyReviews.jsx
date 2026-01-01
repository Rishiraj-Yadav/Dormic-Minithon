"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Star, MessageCircle, Search, TrendingUp, Award } from "lucide-react"

const MyReviews = () => {
  const [activeTab, setActiveTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("newest")

  // Mock reviews data
  const reviews = [
    {
      id: 1,
      listingTitle: "Modern Studio Near Campus",
      listingImage: "/modern-studio-apartment.png",
      reviewer: "Emily Johnson",
      reviewerAvatar: "/reviewer-avatar-1.png",
      rating: 5,
      comment:
        "Amazing place! The location is perfect, just a few minutes walk to campus. The room is exactly as described and Sarah was very responsive to all my questions. Highly recommend!",
      date: "2023-12-10",
      helpful: 12,
      response: "Thank you Emily! It was a pleasure hosting you. You were an excellent tenant!",
    },
    {
      id: 2,
      listingTitle: "Cozy Double Room with Garden View",
      listingImage: "/cozy-double-room-garden-view.jpg",
      reviewer: "Michael Chen",
      reviewerAvatar: "/reviewer-avatar-2.png",
      rating: 4,
      comment:
        "Great room with a beautiful garden view. The shared kitchen was well-maintained and the neighborhood is very quiet. Only minor issue was the WiFi speed could be better.",
      date: "2023-12-05",
      helpful: 8,
      response: "Thanks for the feedback Michael! I've upgraded the internet plan since your stay.",
    },
    {
      id: 3,
      listingTitle: "Modern Studio Near Campus",
      listingImage: "/modern-studio-apartment.png",
      reviewer: "Sarah Williams",
      reviewerAvatar: "/reviewer-avatar-3.png",
      rating: 5,
      comment:
        "Perfect for a student! Clean, modern, and all amenities included. The building has great security and the owner is very professional. Would definitely stay again!",
      date: "2023-11-28",
      helpful: 15,
      response: "",
    },
    {
      id: 4,
      listingTitle: "Budget Single Room",
      listingImage: "/budget-single-room.jpg",
      reviewer: "David Rodriguez",
      reviewerAvatar: "/reviewer-avatar-4.png",
      rating: 3,
      comment:
        "Decent room for the price. Location is good and the room is clean. However, the walls are a bit thin and you can hear neighbors sometimes. Overall okay for budget accommodation.",
      date: "2023-11-20",
      helpful: 5,
      response: "Thank you for the honest feedback David. I'm looking into soundproofing options.",
    },
  ]

  const filteredReviews = reviews
    .filter((review) => {
      const matchesSearch =
        review.listingTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.reviewer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.comment.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesTab =
        activeTab === "all" ||
        (activeTab === "5-star" && review.rating === 5) ||
        (activeTab === "4-star" && review.rating === 4) ||
        (activeTab === "3-star" && review.rating <= 3) ||
        (activeTab === "responded" && review.response) ||
        (activeTab === "pending" && !review.response)

      return matchesSearch && matchesTab
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date) - new Date(a.date)
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date)
      if (sortBy === "highest") return b.rating - a.rating
      if (sortBy === "lowest") return a.rating - b.rating
      return 0
    })

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length || 0
  const totalReviews = reviews.length
  const responseRate = (reviews.filter((r) => r.response).length / totalReviews) * 100 || 0

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "text-yellow-500 fill-current" : "text-gray-400"}`} />
    ))
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Reviews</span>
          </h1>
          <p className="text-gray-400">Manage and respond to reviews from your guests</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          <div className="glass rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-3xl font-bold text-yellow-400">{averageRating.toFixed(1)}</span>
              <Star className="w-8 h-8 text-yellow-500 fill-current" />
            </div>
            <div className="text-gray-400">Average Rating</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-indigo-400 mb-2">{totalReviews}</div>
            <div className="text-gray-400">Total Reviews</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">{responseRate.toFixed(0)}%</div>
            <div className="text-gray-400">Response Rate</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">
              {reviews.filter((r) => r.rating === 5).length}
            </div>
            <div className="text-gray-400">5-Star Reviews</div>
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
                placeholder="Search reviews..."
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
            </select>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Reviews" },
              { id: "5-star", label: "5 Star" },
              { id: "4-star", label: "4 Star" },
              { id: "3-star", label: "3 Star & Below" },
              { id: "responded", label: "Responded" },
              { id: "pending", label: "Pending Response" },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id ? "bg-indigo-600 text-white" : "bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Reviews List */}
        <div className="space-y-6">
          {filteredReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex gap-6">
                {/* Listing Image */}
                <div className="w-24 h-24 flex-shrink-0">
                  <img
                    src={review.listingImage || "/placeholder.svg"}
                    alt={review.listingTitle}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {/* Review Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{review.listingTitle}</h3>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <img
                            src={review.reviewerAvatar || "/placeholder.svg"}
                            alt={review.reviewer}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <span className="text-gray-300 font-medium">{review.reviewer}</span>
                        </div>
                        <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400 mb-1">{new Date(review.date).toLocaleDateString()}</div>
                      <div className="flex items-center gap-1 text-sm text-gray-400">
                        <TrendingUp className="w-4 h-4" />
                        {review.helpful} helpful
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4 leading-relaxed">{review.comment}</p>

                  {/* Owner Response */}
                  {review.response ? (
                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4 text-indigo-400" />
                        <span className="text-sm font-medium text-indigo-400">Your Response</span>
                      </div>
                      <p className="text-gray-300 text-sm">{review.response}</p>
                    </div>
                  ) : (
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageCircle className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-medium text-yellow-400">Response Pending</span>
                      </div>
                      <textarea
                        placeholder="Write your response to this review..."
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-sm"
                        rows={3}
                      />
                      <div className="flex justify-end mt-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
                        >
                          Send Response
                        </motion.button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
            <div className="glass rounded-2xl p-12">
              <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No reviews found</h3>
              <p className="text-gray-400">
                {searchTerm || activeTab !== "all"
                  ? "Try adjusting your search or filters"
                  : "You haven't received any reviews yet"}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default MyReviews
