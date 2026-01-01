// "use client"

// import { motion } from "framer-motion"
// import { Link } from "react-router-dom"
// import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

// const Footer = () => {
//   const footerSections = [
//     {
//       title: "Quick Links",
//       links: [
//         { name: "Home", path: "/" },
//         { name: "About", path: "/about" },
//         { name: "FAQ", path: "/faq" },
//         { name: "Contact", path: "/contact" },
//       ],
//     },
//     {
//       title: "For Renters",
//       links: [
//         { name: "Find Room", path: "/find-room" },
//         { name: "My Bookings", path: "/my-bookings" },
//         { name: "Profile", path: "/profile" },
//         { name: "Support", path: "/support" },
//       ],
//     },
//     {
//       title: "For Owners",
//       links: [
//         { name: "List Rooms", path: "/list-rooms" },
//         { name: "Add Listing", path: "/add-listing" },
//         { name: "My Reviews", path: "/my-reviews" },
//         { name: "Analytics", path: "/analytics" },
//       ],
//     },
//   ]

//   const socialLinks = [
//     { icon: <Facebook className="w-5 h-5" />, href: "#", name: "Facebook" },
//     { icon: <Twitter className="w-5 h-5" />, href: "#", name: "Twitter" },
//     { icon: <Instagram className="w-5 h-5" />, href: "#", name: "Instagram" },
//     { icon: <Linkedin className="w-5 h-5" />, href: "#", name: "LinkedIn" },
//   ]

//   return (
//     <footer className="bg-gradient-to-t from-black to-gray-900 border-t border-white/10">
//       <div className="max-w-7xl mx-auto px-4 py-16">
//         {/* Main Footer Content */}
//         <div className="grid lg:grid-cols-4 gap-8 mb-12">
//           {/* Brand Section */}
//           <div className="lg:col-span-1">
//             <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-6">
//               <Link to="/" className="flex items-center space-x-2 mb-4">
//                 <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
//                   <span className="text-white font-bold text-xl">D</span>
//                 </div>
//                 <span className="text-2xl font-bold gradient-text">DormSpace</span>
//               </Link>
//               <p className="text-gray-400 leading-relaxed mb-6">
//                 Connecting students with premium dormitory spaces. Find your perfect home away from home with our
//                 trusted community.
//               </p>

//               {/* Contact Info */}
//               <div className="space-y-3">
//                 <div className="flex items-center gap-3 text-gray-400">
//                   <Mail className="w-4 h-4" />
//                   <span className="text-sm">hello@dormspace.com</span>
//                 </div>
//                 <div className="flex items-center gap-3 text-gray-400">
//                   <Phone className="w-4 h-4" />
//                   <span className="text-sm">+1 (555) 123-4567</span>
//                 </div>
//                 <div className="flex items-center gap-3 text-gray-400">
//                   <MapPin className="w-4 h-4" />
//                   <span className="text-sm">San Francisco, CA</span>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* Footer Links */}
//           {footerSections.map((section, index) => (
//             <motion.div
//               key={section.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="lg:col-span-1"
//             >
//               <h3 className="text-white font-semibold mb-4">{section.title}</h3>
//               <ul className="space-y-3">
//                 {section.links.map((link) => (
//                   <li key={link.name}>
//                     <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>

//         {/* Newsletter Signup */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="glass rounded-2xl p-8 mb-12"
//         >
//           <div className="text-center mb-6">
//             <h3 className="text-2xl font-bold text-white mb-2">Stay Updated</h3>
//             <p className="text-gray-400">Get the latest updates on new listings and features</p>
//           </div>
//           <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
//             />
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
//             >
//               Subscribe
//             </motion.button>
//           </div>
//         </motion.div>

//         {/* Bottom Footer */}
//         <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             className="text-gray-400 text-sm mb-4 md:mb-0"
//           >
//             © 2024 DormSpace. All rights reserved. Built with ❤️ for students.
//           </motion.div>

//           {/* Social Links */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             className="flex items-center gap-4"
//           >
//             {socialLinks.map((social) => (
//               <motion.a
//                 key={social.name}
//                 href={social.href}
//                 whileHover={{ scale: 1.1, y: -2 }}
//                 whileTap={{ scale: 0.9 }}
//                 className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
//                 aria-label={social.name}
//               >
//                 {social.icon}
//               </motion.a>
//             ))}
//           </motion.div>
//         </div>
//       </div>
//     </footer>
//   )
// }

// export default Footer





















"use client"

import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import FlowingMenu from "./FlowingMenu"

const Footer = () => {
  const flowingMenuLinks = [
    { link: "/", text: "Home", image: "https://images.unsplash.com/photo-1627993478950-8b1d918a2212" },
    { link: "/about", text: "About", image: "https://images.unsplash.com/photo-1543269828-b80c10a30b65" },
    { link: "/faq", text: "FAQ", image: "https://images.unsplash.com/photo-1579769396263-ee6afb707478" },
    { link: "/contact", text: "Contact", image: "https://images.unsplash.com/photo-1517406982544-78dd415668d2" },
  ];

  return (
    <footer className="bg-gradient-to-t from-black to-gray-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full h-96 relative rounded-2xl overflow-hidden glass"
        >
          <FlowingMenu items={flowingMenuLinks} />
        </motion.div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 mt-12 border-t border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm mb-4 md:mb-0"
          >
            © 2024 DormSpace. All rights reserved.
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;