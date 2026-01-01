// "use client"

// import { useState, useEffect } from "react"
// import { motion } from "framer-motion"
// import { useLocation, useNavigate } from "react-router-dom"
// import { useAuth } from "../context/AuthContext"
// import { ArrowLeft, Send, User, Mail, MessageCircle } from "lucide-react"
// import toast from "react-hot-toast"
// import TargetCursor from "../components/TargetCursor"

// const ContactOwner = () => {
//   const navigate = useNavigate()
//   const { state } = useLocation()
//   const { user } = useAuth()
//   const { owner, roomTitle } = state || {}

//   const [formData, setFormData] = useState({
//     toName: owner?.name || "Room Owner",
//     toEmail: owner?.email || "owner@example.com",
//     fromName: user?.profile?.name || user?.name || "You",
//     fromEmail: user?.email || "your.email@example.com",
//     message: "",
//   })

//   useEffect(() => {
//     // Redirect if no owner data is provided
//     if (!owner) {
//       navigate(-1)
//     }
//   }, [owner, navigate])

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData({
//       ...formData,
//       [name]: value,
//     })
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!formData.message.trim()) {
//       toast.error("Message cannot be empty")
//       return
//     }

//     // Simulate sending message to owner
//     console.log("Message Data:", formData)
//     toast.success("Message sent successfully!")
//     navigate(-1)
//   }

//   if (!owner) {
//     return null
//   }

//   return (
//     <div className="min-h-screen py-20 relative z-10">
//       <div className="max-w-4xl mx-auto px-4 relative z-20">
//         <motion.button
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-white hover:text-fuchsia-400 mb-6 transition-colors cursor-target"
//         >
//           <ArrowLeft className="w-5 h-5" />
//           Back to Room Details
//         </motion.button>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="glass rounded-2xl p-8 shadow-2xl"
//         >
//           <div className="text-center mb-8">
//             <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
//               Contact <span className="gradient-text">{owner.name}</span>
//             </h1>
//             <p className="text-gray-400">
//               Message the owner about the room: <span className="italic">{roomTitle}</span>
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   <User className="w-4 h-4 inline mr-2" />
//                   From
//                 </label>
//                 <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
//                   {formData.fromName} ({formData.fromEmail})
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   <User className="w-4 h-4 inline mr-2" />
//                   To
//                 </label>
//                 <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
//                   {formData.toName} ({formData.toEmail})
//                 </div>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-2">
//                 <MessageCircle className="w-4 h-4 inline mr-2" />
//                 Your Message *
//               </label>
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows={8}
//                 className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none cursor-target"
//                 placeholder="Write your message here..."
//                 required
//               />
//             </div>

//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               type="submit"
//               className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-target"
//             >
//               <Send className="w-5 h-5" />
//               Send Message
//             </motion.button>
//           </form>
//         </motion.div>
//       </div>
//       <TargetCursor spinDuration={2} hideDefaultCursor={true} />
//     </div>
//   )
// }

// export default ContactOwner












"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { ArrowLeft, Send, User, Mail, MessageCircle } from "lucide-react"
import toast from "react-hot-toast"

const ContactOwner = () => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { user } = useAuth()
  const { owner, roomTitle } = state || {}

  const [formData, setFormData] = useState({
    toName: owner?.name || "Room Owner",
    toEmail: owner?.email || "owner@example.com",
    fromName: user?.profile?.name || user?.name || "You",
    fromEmail: user?.email || "your.email@example.com",
    message: "",
  })

  useEffect(() => {
    // Redirect if no owner data is provided
    if (!owner) {
      navigate(-1)
    }
  }, [owner, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.message.trim()) {
      toast.error("Message cannot be empty")
      return
    }

    // Simulate sending message to owner
    console.log("Message Data:", formData)
    toast.success("Message sent successfully!")
    navigate(-1)
  }

  if (!owner) {
    return null
  }

  return (
    <div className="min-h-screen py-20 relative z-10">
      <div className="max-w-4xl mx-auto px-4 relative z-20">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white hover:text-fuchsia-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Room Details
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8 shadow-2xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Contact <span className="gradient-text">{owner.name}</span>
            </h1>
            <p className="text-gray-400">
              Message the owner about the room: <span className="italic">{roomTitle}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  From
                </label>
                <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                  {formData.fromName} ({formData.fromEmail})
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  To
                </label>
                <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white">
                  {formData.toName} ({formData.toEmail})
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <MessageCircle className="w-4 h-4 inline mr-2" />
                Your Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={8}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                placeholder="Write your message here..."
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactOwner