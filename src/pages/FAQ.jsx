// "use client"

// import { useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { ChevronDown, HelpCircle } from "lucide-react"

// const FAQ = () => {
//   const [openIndex, setOpenIndex] = useState(null)

//   const faqs = [
//     {
//       question: "How do I create an account on DormSpace?",
//       answer:
//         "Simply click on the 'Sign Up' button in the navigation bar, choose whether you're a student/renter or room owner, fill in your details, and you're ready to go! Your profile will be automatically created upon signup.",
//     },
//     {
//       question: "Is DormSpace free to use?",
//       answer:
//         "Yes! DormSpace is completely free for students looking for accommodation. Room owners can list their first property for free, with premium features available for enhanced visibility.",
//     },
//     {
//       question: "How do I list my room as an owner?",
//       answer:
//         "After signing up as a room owner, navigate to 'List Rooms' in your dashboard. Click 'Add New Listing' and fill in all the details about your property, including photos, description, location, and pricing.",
//     },
//     {
//       question: "Can I book a room directly through the platform?",
//       answer:
//         "Yes! Once you find a room you like, you can book it directly through our secure booking system. You'll be able to communicate with the owner and manage your booking through your dashboard.",
//     },
//     {
//       question: "How do reviews work on DormSpace?",
//       answer:
//         "After your stay, you can leave a review for the property and owner. Similarly, owners can review tenants. This helps build trust and transparency in our community.",
//     },
//     {
//       question: "What if I need to cancel my booking?",
//       answer:
//         "You can manage your bookings through the 'My Bookings' section in your dashboard. Cancellation policies vary by property, so please check the specific terms when booking.",
//     },
//     {
//       question: "How do I update my profile information?",
//       answer:
//         "Go to your 'Profile' page where you can update your personal information, preferences, and profile picture. Changes are saved automatically.",
//     },
//     {
//       question: "Is my personal information secure?",
//       answer:
//         "We take privacy and security seriously. All personal information is encrypted and stored securely. We never share your data with third parties without your consent.",
//     },
//     {
//       question: "Can I message property owners directly?",
//       answer:
//         "Yes! Our platform includes a secure messaging system that allows you to communicate directly with property owners while keeping your personal contact information private.",
//     },
//     {
//       question: "What should I do if I encounter a problem?",
//       answer:
//         "If you experience any issues, please contact our support team through the help section. We're here to help resolve any problems quickly and efficiently.",
//     },
//   ]

//   const toggleFAQ = (index) => {
//     setOpenIndex(openIndex === index ? null : index)
//   }

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-4xl mx-auto px-4">
//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
//           <HelpCircle className="w-16 h-16 text-indigo-500 mx-auto mb-6" />
//           <h1 className="text-5xl md:text-6xl font-bold mb-6">
//             Frequently Asked <span className="gradient-text">Questions</span>
//           </h1>
//           <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//             Find answers to common questions about using DormSpace
//           </p>
//         </motion.div>

//         {/* FAQ List */}
//         <div className="space-y-4">
//           {faqs.map((faq, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.05 }}
//               className="glass rounded-2xl overflow-hidden"
//             >
//               <button
//                 onClick={() => toggleFAQ(index)}
//                 className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
//               >
//                 <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
//                 <motion.div
//                   animate={{ rotate: openIndex === index ? 180 : 0 }}
//                   transition={{ duration: 0.2 }}
//                   className="flex-shrink-0"
//                 >
//                   <ChevronDown className="w-5 h-5 text-gray-400" />
//                 </motion.div>
//               </button>

//               <AnimatePresence>
//                 {openIndex === index && (
//                   <motion.div
//                     initial={{ height: 0, opacity: 0 }}
//                     animate={{ height: "auto", opacity: 1 }}
//                     exit={{ height: 0, opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="overflow-hidden"
//                   >
//                     <div className="px-6 pb-6">
//                       <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           ))}
//         </div>

//         {/* Contact Section */}
//         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mt-16 text-center">
//           <div className="glass rounded-2xl p-8">
//             <h2 className="text-2xl font-bold mb-4 text-white">Still have questions?</h2>
//             <p className="text-gray-400 mb-6">
//               Can't find the answer you're looking for? Our support team is here to help.
//             </p>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
//             >
//               Contact Support
//             </motion.button>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// export default FAQ



















// "use client"

// import { motion } from "framer-motion"
// import { HelpCircle } from "lucide-react"
// import ScrollStack, { ScrollStackItem } from "../components/ScrollStack/ScrollStack"

// const FAQ = () => {
//   const faqs = [
//     {
//       question: "How do I create an account on DormSpace?",
//       answer: "Simply click on the 'Sign Up' button in the navigation bar, choose whether you're a student/renter or room owner, fill in your details, and you're ready to go! Your profile will be automatically created upon signup.",
//     },
//     {
//       question: "Is DormSpace free to use?",
//       answer: "Yes! DormSpace is completely free for students looking for accommodation. Room owners can list their first property for free, with premium features available for enhanced visibility.",
//     },
//     {
//       question: "How do I list my room as an owner?",
//       answer: "After signing up as a room owner, navigate to 'List Rooms' in your dashboard. Click 'Add New Listing' and fill in all the details about your property, including photos, description, location, and pricing.",
//     },
//     {
//       question: "Can I book a room directly through the platform?",
//       answer: "Yes! Once you find a room you like, you can book it directly through our secure booking system. You'll be able to communicate with the owner and manage your booking through your dashboard.",
//     },
//     {
//       question: "How do reviews work on DormSpace?",
//       answer: "After your stay, you can leave a review for the property and owner. Similarly, owners can review tenants. This helps build trust and transparency in our community.",
//     },
//     {
//       question: "What if I need to cancel my booking?",
//       answer: "You can manage your bookings through the 'My Bookings' section in your dashboard. Cancellation policies vary by property, so please check the specific terms when booking.",
//     },
//     {
//       question: "How do I update my profile information?",
//       answer: "Go to your 'Profile' page where you can update your personal information, preferences, and profile picture. Changes are saved automatically.",
//     },
//     {
//       question: "Is my personal information secure?",
//       answer: "We take privacy and security seriously. All personal information is encrypted and stored securely. We never share your data with third parties without your consent.",
//     },
//     {
//       question: "Can I message property owners directly?",
//       answer: "Yes! Our platform includes a secure messaging system that allows you to communicate directly with property owners while keeping your personal contact information private.",
//     },
//     {
//       question: "What should I do if I encounter a problem?",
//       answer: "If you experience any issues, please contact our support team through the help section. We're here to help resolve any problems quickly and efficiently.",
//     },
//   ];

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-4xl mx-auto px-4">
//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
//           <HelpCircle className="w-16 h-16 text-indigo-500 mx-auto mb-6" />
//           <h1 className="text-5xl md:text-6xl font-bold mb-6">
//             Frequently Asked <span className="gradient-text">Questions</span>
//           </h1>
//           <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//             Find answers to common questions about using DormSpace
//           </p>
//         </motion.div>

//         {/* ScrollStack FAQ List */}
//         <div className="min-h-[150vh]">
//           <ScrollStack itemDistance={50} itemScale={0.015} itemStackDistance={20} useWindowScroll={true}>
//             {faqs.map((faq, index) => (
//               <ScrollStackItem key={index}>
//                 <div className="glass rounded-2xl p-8">
//                   <h3 className="text-2xl font-semibold text-white mb-4">{faq.question}</h3>
//                   <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
//                 </div>
//               </ScrollStackItem>
//             ))}
//           </ScrollStack>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FAQ;













"use client"

import { motion } from "framer-motion"
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react" // Import Chevron icons
import ScrollStack, { ScrollStackItem } from "../components/ScrollStack/ScrollStack"
import { useState } from "react" // Import useState for managing hover state

const FAQ = () => {
  const faqs = [
    {
      question: "How do I create an account on DormSpace?",
      answer: "Simply click on the 'Sign Up' button in the navigation bar, choose whether you're a student/renter or room owner, fill in your details, and you're ready to go! Your profile will be automatically created upon signup.",
    },
    {
      question: "Is DormSpace free to use?",
      answer: "Yes! DormSpace is completely free for students looking for accommodation. Room owners can list their first property for free, with premium features available for enhanced visibility.",
    },
    {
      question: "How do I list my room as an owner?",
      answer: "After signing up as a room owner, navigate to 'List Rooms' in your dashboard. Click 'Add New Listing' and fill in all the details about your property, including photos, description, location, and pricing.",
    },
    {
      question: "Can I book a room directly through the platform?",
      answer: "Yes! Once you find a room you like, you can book it directly through our secure booking system. You'll be able to communicate with the owner and manage your booking through your dashboard.",
    },
    {
      question: "How do reviews work on DormSpace?",
      answer: "After your stay, you can leave a review for the property and owner. Similarly, owners can review tenants. This helps build trust and transparency in our community.",
    },
    {
      question: "What if I need to cancel my booking?",
      answer: "You can manage your bookings through the 'My Bookings' section in your dashboard. Cancellation policies vary by property, so please check the specific terms when booking.",
    },
    {
      question: "How do I update my profile information?",
      answer: "Go to your 'Profile' page where you can update your personal information, preferences, and profile picture. Changes are saved automatically.",
    },
    {
      question: "Is my personal information secure?",
      answer: "We take privacy and security seriously. All personal information is encrypted and stored securely. We never share your data with third parties without your consent.",
    },
    {
      question: "Can I message property owners directly?",
      answer: "Yes! Our platform includes a secure messaging system that allows you to communicate directly with property owners while keeping your personal contact information private.",
    },
    {
      question: "What should I do if I encounter a problem?",
      answer: "If you experience any issues, please contact our support team through the help section. We're here to help resolve any problems quickly and efficiently.",
    },
  ];

  // Component for an individual FAQ item with hover effect
  const FaqCard = ({ question, answer }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <div
        className="glass rounded-2xl p-8 relative overflow-hidden transition-all duration-300 ease-in-out"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        // Added the flicker-animation class here
      >
        <h3 className="text-2xl font-semibold text-white mb-4 flex justify-between items-center cursor-pointer">
          <span>{question}</span>
          <motion.span
            initial={{ rotate: 0 }}
            animate={{ rotate: isHovered ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isHovered ? <ChevronUp className="w-6 h-6 text-indigo-400" /> : <ChevronDown className="w-6 h-6 text-indigo-400" />}
          </motion.span>
        </h3>
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <p className="text-gray-300 leading-relaxed pt-2">{answer}</p>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-20 relative z-10">
      {/* Background blobs for extra visual flair */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>


      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <HelpCircle className="w-16 h-16 text-indigo-500 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Find answers to common questions about using DormSpace
          </p>
        </motion.div>

        {/* ScrollStack FAQ List */}
        <div className="min-h-[150vh] relative z-20">
          <ScrollStack itemDistance={50} itemScale={0.015} itemStackDistance={20} useWindowScroll={true}>
            {faqs.map((faq, index) => (
              <ScrollStackItem key={index} itemClassName="flicker-animation"> {/* Apply flicker class here */}
                <FaqCard question={faq.question} answer={faq.answer} />
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </div>
  );
};

export default FAQ;