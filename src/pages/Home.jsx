// "use client"

// import { useEffect, useRef } from "react"
// import { Link } from "react-router-dom"
// import { motion } from "framer-motion"
// import { ArrowRight, Star, Users, HomeIcon, Shield } from "lucide-react"
// import RotatingText from "../components/RotatingText"
// import CardSwap, { Card } from "../components/CardSwap"

// const Home = () => {
//   const videoRef = useRef(null)

//   useEffect(() => {
//     // This ensures the video plays on component mount
//     if (videoRef.current) {
//       videoRef.current.play()
//     }
//   }, [])

//   const features = [
//     {
//       icon: <HomeIcon className="w-8 h-8" />,
//       title: "Premium Listings",
//       description: "Discover high-quality dormitory spaces with detailed descriptions and stunning visuals",
//     },
//     {
//       icon: <Users className="w-8 h-8" />,
//       title: "Trusted Community",
//       description: "Connect with verified room owners and renters in a secure environment",
//     },
//     {
//       icon: <Shield className="w-8 h-8" />,
//       title: "Secure Booking",
//       description: "Safe and reliable booking system with comprehensive review management",
//     },
//     {
//       icon: <Star className="w-8 h-8" />,
//       title: "Top Rated",
//       description: "Join thousands of satisfied users who found their perfect dormitory match",
//     },
//   ]

//   const stats = [
//     { number: "10K+", label: "Happy Students" },
//     { number: "5K+", label: "Premium Rooms" },
//     { number: "50+", label: "Cities" },
//     { number: "4.9", label: "Average Rating" },
//   ]

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative h-screen flex items-center justify-center overflow-hidden">

//         {/* This is the autoplaying video background */}
//         <div className="absolute inset-0 z-0">
//           <video
//             ref={videoRef}
//             autoPlay
//             muted
//             loop
//             playsInline
//             className="w-full h-full object-cover"
//           >
//             <source
//               src="/One Take Drone Shots For Hotels & Resorts.mp4"
//               type="video/mp4"
//             />
//           </video>
//           {/* This adds a dark overlay for better text readability */}
//           <div className="absolute inset-0 bg-black/60"></div>
//         </div>

//         {/* Hero Content Grid */}
//         <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
//           <div className="grid md:grid-cols-2 gap-8 items-center">

//             {/* Column 1: Text Content */}
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               className="text-center md:text-left"
//             >
//               <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
//                 <span className="gradient-text">Find Your Perfect</span>
//                 <br />
//                 <RotatingText
//                   texts={['Dormitory Space', 'Student Home', 'Dream Room']}
//                   mainClassName="text-white"
//                   staggerFrom={"last"}
//                   initial={{ y: "100%" }}
//                   animate={{ y: 0 }}
//                   exit={{ y: "-120%" }}
//                   staggerDuration={0.025}
//                   splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
//                   transition={{ type: "spring", damping: 30, stiffness: 400 }}
//                   rotationInterval={2000}
//                 />
//               </h1>
//               <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
//                 Connect with premium dormitory spaces and trusted communities. Your ideal living experience awaits.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
//                 <Link to="/signup">
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:shadow-2xl transition-all duration-300"
//                   >
//                     Get Started <ArrowRight className="w-5 h-5" />
//                   </motion.button>
//                 </Link>
//                 <Link to="/about">
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
//                   >
//                     Learn More
//                   </motion.button>
//                 </Link>
//               </div>
//             </motion.div>

//             {/* Column 2: CardSwap Animation */}
//             <div className="relative h-[400px] md:h-[600px] hidden md:block">
//               <CardSwap
//                 cardDistance={60}
//                 verticalDistance={70}
//                 delay={5000}
//                 pauseOnHover={false}
//               >
//                 <Card>
//                   <img src="/modern-studio-apartment.png" alt="Modern Studio" className="w-full h-full object-cover rounded-xl" />
//                 </Card>
//                 <Card>
//                   <img src="/cozy-double-room-garden-view.jpg" alt="Cozy Room" className="w-full h-full object-cover rounded-xl" />
//                 </Card>
//                 <Card>
//                   <img src="/luxury-student-suite-gym.jpg" alt="Luxury Suite" className="w-full h-full object-cover rounded-xl" />
//                 </Card>
//               </CardSwap>
//             </div>
//           </div>
//         </div>

//         {/* Scroll Indicator */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.5 }}
//           className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
//         >
//           <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
//             <motion.div
//               animate={{ y: [0, 12, 0] }}
//               transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
//               className="w-1 h-3 bg-white/60 rounded-full mt-2"
//             />
//           </div>
//         </motion.div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-20 bg-gradient-to-r from-indigo-900/20 to-purple-900/20">
//         <div className="max-w-6xl mx-auto px-4">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {stats.map((stat, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="text-center"
//               >
//                 <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.number}</div>
//                 <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20">
//         <div className="max-w-6xl mx-auto px-4">
//           <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6">
//               Why Choose <span className="gradient-text">DormSpace</span>?
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//               Experience the future of dormitory management with our premium platform
//             </p>
//           </motion.div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className="glass rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300"
//               >
//                 <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white">
//                   {feature.icon}
//                 </div>
//                 <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
//                 <p className="text-gray-400 leading-relaxed">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-indigo-600/10 to-purple-600/10">
//         <div className="max-w-4xl mx-auto text-center px-4">
//           <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
//             <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
//               Ready to Find Your <span className="gradient-text">Perfect Space</span>?
//             </h2>
//             <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
//               Join thousands of students and property owners who trust DormSpace for their accommodation needs.
//             </p>
//             <Link to="/signup">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg inline-flex items-center gap-2 hover:shadow-2xl transition-all duration-300"
//               >
//                 Start Your Journey <ArrowRight className="w-5 h-5" />
//               </motion.button>
//             </Link>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default Home

"use client";

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Users, HomeIcon, Shield } from "lucide-react";
import RotatingText from "../components/RotatingText";
import CardSwap, { Card } from "../components/CardSwap";

const Home = () => {
  const videoRef = useRef(null);
  const heroRef = useRef(null);

  // This is for the new scroll animation
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"], // Animate from the start of the section until it leaves the top of the screen
  });

  // Transform scroll progress (0 to 1) into motion values
  const imageXLeft = useTransform(scrollYProgress, [0, 0.3], ["0%", "-500%"]);
  const imageXRight = useTransform(scrollYProgress, [0, 0.3], ["0%", "500%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  const features = [
    {
      icon: <HomeIcon className="w-8 h-8" />,
      title: "Premium Listings",
      description:
        "Discover high-quality dormitory spaces with detailed descriptions and stunning visuals",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Trusted Community",
      description:
        "Connect with verified room owners and renters in a secure environment",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Booking",
      description:
        "Safe and reliable booking system with comprehensive review management",
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Top Rated",
      description:
        "Join thousands of satisfied users who found their perfect dormitory match",
    },
  ];

  const stats = [
    { number: "10K+", label: "Happy Students" },
    { number: "5K+", label: "Premium Rooms" },
    { number: "50+", label: "Cities" },
    { number: "4.9", label: "Average Rating" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Autoplaying video background */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source
              src="/One Take Drone Shots For Hotels & Resorts.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* --- SCROLL-BASED ANIMATION IMAGES --- */}
        <motion.div
          style={{ x: imageXLeft }}
          className="absolute top-1/4 left-[5%] w-48 h-32 hidden lg:block"
        >
          <img
            src="/luxury-student-suite-gym.jpg"
            alt="Portrait 1"
            className="w-full h-full object-cover rounded-xl shadow-2xl transform -rotate-12"
          />
        </motion.div>
        <motion.div
          style={{ x: imageXRight }}
          className="absolute bottom-1/4 right-[10%] w-56 h-40 hidden lg:block"
        >
          <img
            src="/budget-single-room.jpg"
            alt="Portrait 2"
            className="w-full h-full object-cover rounded-xl shadow-2xl transform rotate-6"
          />
        </motion.div>
        <motion.div
          style={{ x: imageXRight }}
          className="absolute top-[15%] right-[15%] w-32 h-24 hidden lg:block"
        >
          <img
            src="/modern-studio-apartment.png"
            alt="Portrait 3"
            className="w-full h-full object-cover rounded-xl shadow-2xl transform rotate-12"
          />
        </motion.div>
        {/* --- END OF ANIMATION IMAGES --- */}

        {/* Centered Hero Content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ opacity: textOpacity, scale: textScale }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-[#ffd500]">Find Your Perfect</span>
              <br />
              <RotatingText
                texts={["Dormitory Space", "Student Home", "Dream Room"]}
                mainClassName="text-white"
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2000}
              />
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Connect with premium dormitory spaces and trusted communities.
              Your ideal living experience awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:shadow-2xl transition-all duration-300"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-900/20 to-purple-900/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* --- MODIFIED FEATURES SECTION --- */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Column 1: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why Choose <span className="gradient-text">DormSpace</span>?
              </h2>
              <p className="text-xl text-gray-400 max-w-md leading-relaxed">
                Experience the future of dormitory management with our premium
                platform, designed for students and property owners alike.
              </p>
            </motion.div>

            {/* Column 2: CardSwap Animation */}
            <div className="relative h-[450px] w-full">
              <CardSwap
                cardDistance={40}
                verticalDistance={40}
                delay={4000}
                skewAmount={4}
                width={380}
                height={300}
              >
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    customClass="!bg-transparent p-[1px] rounded-2xl bg-gradient-to-br from-indigo-500/50 via-purple-500/50 to-pink-500/50"
                  >
                    <div className="w-full h-full bg-gray-900/80 backdrop-blur-sm rounded-[15px] p-8 flex flex-col items-center text-center">
                      <div className="mb-4">{feature.icon}</div>
                      <h3 className="text-2xl font-bold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600/10 to-purple-600/10">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Find Your{" "}
              <span className="gradient-text">Perfect Space</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of students and property owners who trust DormSpace
              for their accommodation needs.
            </p>
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg inline-flex items-center gap-2 hover:shadow-2xl transition-all duration-300"
              >
                Start Your Journey <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
