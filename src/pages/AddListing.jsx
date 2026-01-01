// "use client"

// import { useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { motion } from "framer-motion"
// import { Upload, X, Plus, MapPin, DollarSign, Home, FileText, Camera, Check } from "lucide-react"
// import toast from "react-hot-toast"

// const AddListing = () => {
//   const navigate = useNavigate()
//   const [currentStep, setCurrentStep] = useState(1)
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     price: "",
//     location: "",
//     roomType: "",
//     amenities: [],
//     images: [],
//     faq: [{ question: "", answer: "" }],
//     rules: "",
//     availability: "",
//   })

//   const steps = [
//     { id: 1, title: "Basic Info", icon: <Home className="w-5 h-5" /> },
//     { id: 2, title: "Details", icon: <FileText className="w-5 h-5" /> },
//     { id: 3, title: "Images", icon: <Camera className="w-5 h-5" /> },
//     { id: 4, title: "FAQ & Rules", icon: <Check className="w-5 h-5" /> },
//   ]

//   const roomTypes = ["Single", "Double", "Suite", "Studio", "Shared"]
//   const availableAmenities = [
//     "WiFi",
//     "AC",
//     "Parking",
//     "Laundry",
//     "Kitchen",
//     "Gym",
//     "Pool",
//     "Security",
//     "Furnished",
//     "Pet-friendly",
//     "Study Area",
//     "Garden",
//   ]

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }))
//   }

//   const handleAmenityToggle = (amenity) => {
//     setFormData((prev) => ({
//       ...prev,
//       amenities: prev.amenities.includes(amenity)
//         ? prev.amenities.filter((a) => a !== amenity)
//         : [...prev.amenities, amenity],
//     }))
//   }

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files)
//     // In a real app, you would upload these to a server
//     const imageUrls = files.map((file) => URL.createObjectURL(file))
//     setFormData((prev) => ({
//       ...prev,
//       images: [...prev.images, ...imageUrls],
//     }))
//   }

//   const removeImage = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       images: prev.images.filter((_, i) => i !== index),
//     }))
//   }

//   const handleFAQChange = (index, field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       faq: prev.faq.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
//     }))
//   }

//   const addFAQItem = () => {
//     setFormData((prev) => ({
//       ...prev,
//       faq: [...prev.faq, { question: "", answer: "" }],
//     }))
//   }

//   const removeFAQItem = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       faq: prev.faq.filter((_, i) => i !== index),
//     }))
//   }

//   const handleNext = () => {
//     if (currentStep < 4) {
//       setCurrentStep(currentStep + 1)
//     }
//   }

//   const handlePrevious = () => {
//     if (currentStep > 1) {
//       setCurrentStep(currentStep - 1)
//     }
//   }

//   const handleSubmit = () => {
//     // Validate form
//     if (!formData.title || !formData.description || !formData.price || !formData.location) {
//       toast.error("Please fill in all required fields")
//       return
//     }

//     // In a real app, you would submit this to your backend
//     toast.success("Listing created successfully!")
//     navigate("/list-rooms")
//   }

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && currentStep < 4) {
//       e.preventDefault()
//       handleNext()
//     }
//   }

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-4xl mx-auto px-4">
//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">
//             Add New <span className="gradient-text">Listing</span>
//           </h1>
//           <p className="text-gray-400">Create a compelling listing to attract potential renters</p>
//         </motion.div>

//         {/* Progress Steps */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="glass rounded-2xl p-6 mb-8"
//         >
//           <div className="flex items-center justify-between">
//             {steps.map((step, index) => (
//               <div key={step.id} className="flex items-center">
//                 <div
//                   className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
//                     currentStep >= step.id
//                       ? "bg-indigo-600 border-indigo-600 text-white"
//                       : "border-gray-600 text-gray-400"
//                   }`}
//                 >
//                   {step.icon}
//                 </div>
//                 <div className="ml-3 hidden md:block">
//                   <div className={`text-sm font-medium ${currentStep >= step.id ? "text-white" : "text-gray-400"}`}>
//                     {step.title}
//                   </div>
//                 </div>
//                 {index < steps.length - 1 && (
//                   <div className={`w-16 h-0.5 mx-4 ${currentStep > step.id ? "bg-indigo-600" : "bg-gray-600"}`} />
//                 )}
//               </div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Form Content */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="glass rounded-2xl p-8"
//         >
//           {/* Step 1: Basic Info */}
//           {currentStep === 1 && (
//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-white mb-6">Basic Information</h2>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   <Home className="w-4 h-4 inline mr-2" />
//                   Listing Title *
//                 </label>
//                 <input
//                   type="text"
//                   name="title"
//                   value={formData.title}
//                   onChange={handleChange}
//                   onKeyPress={handleKeyPress}
//                   className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//                   placeholder="e.g., Modern Studio Near Campus"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   <FileText className="w-4 h-4 inline mr-2" />
//                   Description *
//                 </label>
//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={4}
//                   className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
//                   placeholder="Describe your room in detail..."
//                   required
//                 />
//               </div>

//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     <DollarSign className="w-4 h-4 inline mr-2" />
//                     Monthly Rent *
//                   </label>
//                   <input
//                     type="number"
//                     name="price"
//                     value={formData.price}
//                     onChange={handleChange}
//                     onKeyPress={handleKeyPress}
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//                     placeholder="650"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">Room Type *</label>
//                   <select
//                     name="roomType"
//                     value={formData.roomType}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//                     required
//                   >
//                     <option value="">Select room type</option>
//                     {roomTypes.map((type) => (
//                       <option key={type} value={type}>
//                         {type}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   <MapPin className="w-4 h-4 inline mr-2" />
//                   Location *
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   onKeyPress={handleKeyPress}
//                   className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//                   placeholder="e.g., Downtown University District"
//                   required
//                 />
//               </div>
//             </div>
//           )}

//           {/* Step 2: Details */}
//           {currentStep === 2 && (
//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-white mb-6">Room Details</h2>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-3">Amenities</label>
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                   {availableAmenities.map((amenity) => (
//                     <motion.button
//                       key={amenity}
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       type="button"
//                       onClick={() => handleAmenityToggle(amenity)}
//                       className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
//                         formData.amenities.includes(amenity)
//                           ? "bg-indigo-600 text-white"
//                           : "bg-white/5 text-gray-300 hover:bg-white/10"
//                       }`}
//                     >
//                       {amenity}
//                     </motion.button>
//                   ))}
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">Availability</label>
//                 <input
//                   type="text"
//                   name="availability"
//                   value={formData.availability}
//                   onChange={handleChange}
//                   onKeyPress={handleKeyPress}
//                   className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//                   placeholder="e.g., Available from January 2024"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">House Rules</label>
//                 <textarea
//                   name="rules"
//                   value={formData.rules}
//                   onChange={handleChange}
//                   rows={4}
//                   className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
//                   placeholder="List any house rules or requirements..."
//                 />
//               </div>
//             </div>
//           )}

//           {/* Step 3: Images */}
//           {currentStep === 3 && (
//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-white mb-6">Upload Images</h2>

//               <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
//                 <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-300 mb-4">Drag and drop images here, or click to select</p>
//                 <input
//                   type="file"
//                   multiple
//                   accept="image/*"
//                   onChange={handleImageUpload}
//                   className="hidden"
//                   id="image-upload"
//                 />
//                 <label
//                   htmlFor="image-upload"
//                   className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium cursor-pointer transition-colors"
//                 >
//                   <Camera className="w-5 h-5" />
//                   Choose Images
//                 </label>
//               </div>

//               {formData.images.length > 0 && (
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {formData.images.map((image, index) => (
//                     <div key={index} className="relative group">
//                       <img
//                         src={image || "/placeholder.svg"}
//                         alt={`Upload ${index + 1}`}
//                         className="w-full h-32 object-cover rounded-xl"
//                       />
//                       <button
//                         onClick={() => removeImage(index)}
//                         className="absolute top-2 right-2 w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
//                       >
//                         <X className="w-4 h-4" />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Step 4: FAQ & Rules */}
//           {currentStep === 4 && (
//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-white mb-6">FAQ & Additional Info</h2>

//               <div>
//                 <div className="flex items-center justify-between mb-4">
//                   <label className="block text-sm font-medium text-gray-300">Frequently Asked Questions</label>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     type="button"
//                     onClick={addFAQItem}
//                     className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
//                   >
//                     <Plus className="w-4 h-4" />
//                     Add FAQ
//                   </motion.button>
//                 </div>

//                 <div className="space-y-4">
//                   {formData.faq.map((item, index) => (
//                     <div key={index} className="glass rounded-xl p-4">
//                       <div className="flex items-start justify-between mb-3">
//                         <span className="text-sm font-medium text-gray-300">FAQ #{index + 1}</span>
//                         {formData.faq.length > 1 && (
//                           <button
//                             onClick={() => removeFAQItem(index)}
//                             className="text-red-400 hover:text-red-300 transition-colors"
//                           >
//                             <X className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                       <div className="space-y-3">
//                         <input
//                           type="text"
//                           value={item.question}
//                           onChange={(e) => handleFAQChange(index, "question", e.target.value)}
//                           className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//                           placeholder="Enter question..."
//                         />
//                         <textarea
//                           value={item.answer}
//                           onChange={(e) => handleFAQChange(index, "answer", e.target.value)}
//                           rows={2}
//                           className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
//                           placeholder="Enter answer..."
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Navigation Buttons */}
//           <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handlePrevious}
//               disabled={currentStep === 1}
//               className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Previous
//             </motion.button>

//             <div className="text-sm text-gray-400">
//               Step {currentStep} of {steps.length}
//             </div>

//             {currentStep < 4 ? (
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleNext}
//                 className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors"
//               >
//                 Next
//               </motion.button>
//             ) : (
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleSubmit}
//                 className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
//               >
//                 Create Listing
//               </motion.button>
//             )}
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// export default AddListing













"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Upload, X, Plus, MapPin, DollarSign, Home, FileText, Camera, Check } from "lucide-react"
import toast from "react-hot-toast"

const AddListing = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    roomType: "",
    amenities: [],
    images: [],
    faq: [{ question: "", answer: "" }],
    rules: "",
    availability: "",
  })

  const steps = [
    { id: 1, title: "Basic Info", icon: <Home className="w-5 h-5" /> },
    { id: 2, title: "Details", icon: <FileText className="w-5 h-5" /> },
    { id: 3, title: "Images", icon: <Camera className="w-5 h-5" /> },
    { id: 4, title: "FAQ & Rules", icon: <Check className="w-5 h-5" /> },
  ]

  const roomTypes = ["Single", "Double", "Suite", "Studio", "Shared"]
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
    "Study Area",
    "Garden",
  ]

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

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    // In a real app, you would upload these to a server
    const imageUrls = files.map((file) => URL.createObjectURL(file))
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...imageUrls],
    }))
  }

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleFAQChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      faq: prev.faq.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }))
  }

  const addFAQItem = () => {
    setFormData((prev) => ({
      ...prev,
      faq: [...prev.faq, { question: "", answer: "" }],
    }))
  }

  const removeFAQItem = (index) => {
    setFormData((prev) => ({
      ...prev,
      faq: prev.faq.filter((_, i) => i !== index),
    }))
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // Validate form
    if (!formData.title || !formData.description || !formData.price || !formData.location) {
      toast.error("Please fill in all required fields")
      return
    }

    // In a real app, you would submit this to your backend
    toast.success("Listing created successfully!")
    navigate("/list-rooms")
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && currentStep < 4) {
      e.preventDefault()
      handleNext()
    }
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Add New <span className="gradient-text">Listing</span>
          </h1>
          <p className="text-gray-400">Create a compelling listing to attract potential renters</p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
                    currentStep >= step.id
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : "border-gray-600 text-gray-400"
                  }`}
                >
                  {step.icon}
                </div>
                <div className="ml-3 hidden md:block">
                  <div className={`text-sm font-medium ${currentStep >= step.id ? "text-white" : "text-gray-400"}`}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${currentStep > step.id ? "bg-indigo-600" : "bg-gray-600"}`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-8"
        >
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">Basic Information</h2>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Home className="w-4 h-4 inline mr-2" />
                  Listing Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="e.g., Modern Studio Near Campus"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <FileText className="w-4 h-4 inline mr-2" />
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  placeholder="Describe your room in detail..."
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <DollarSign className="w-4 h-4 inline mr-2" />
                    Monthly Rent *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="650"
                    required
                  />
                </div>

                <div>
                  <label className=" block text-sm font-medium text-gray-300 mb-2">Room Type *</label>
                  <select
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Select room type</option>
                    {roomTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="e.g., Downtown University District"
                  required
                />
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">Room Details</h2>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Amenities</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {availableAmenities.map((amenity) => (
                    <motion.button
                      key={amenity}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => handleAmenityToggle(amenity)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        formData.amenities.includes(amenity)
                          ? "bg-indigo-600 text-white"
                          : "bg-white/5 text-gray-300 hover:bg-white/10"
                      }`}
                    >
                      {amenity}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Availability</label>
                <input
                  type="text"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="e.g., Available from January 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">House Rules</label>
                <textarea
                  name="rules"
                  value={formData.rules}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  placeholder="List any house rules or requirements..."
                />
              </div>
            </div>
          )}

          {/* Step 3: Images */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">Upload Images</h2>

              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-300 mb-4">Drag and drop images here, or click to select</p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium cursor-pointer transition-colors"
                >
                  <Camera className="w-5 h-5" />
                  Choose Images
                </label>
              </div>

              {formData.images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {formData.images.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 4: FAQ & Rules */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">FAQ & Additional Info</h2>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-gray-300">Frequently Asked Questions</label>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={addFAQItem}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add FAQ
                  </motion.button>
                </div>

                <div className="space-y-4">
                  {formData.faq.map((item, index) => (
                    <div key={index} className="glass rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-sm font-medium text-gray-300">FAQ #{index + 1}</span>
                        {formData.faq.length > 1 && (
                          <button
                            onClick={() => removeFAQItem(index)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={item.question}
                          onChange={(e) => handleFAQChange(index, "question", e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                          placeholder="Enter question..."
                        />
                        <textarea
                          value={item.answer}
                          onChange={(e) => handleFAQChange(index, "answer", e.target.value)}
                          rows={2}
                          className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                          placeholder="Enter answer..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </motion.button>

            <div className="text-sm text-gray-400">
              Step {currentStep} of {steps.length}
            </div>

            {currentStep < 4 ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors"
              >
                Next
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
              >
                Create Listing
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AddListing