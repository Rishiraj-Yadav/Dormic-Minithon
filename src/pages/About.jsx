"use client"
import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, Heart } from "lucide-react"

const About = () => {
  const creators = [
    {
      name: "Alex Johnson",
      role: "Full Stack Developer",
      bio: "Passionate about creating seamless user experiences and robust backend systems.",
      avatar: "/professional-developer-portrait.png",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      bio: "Specializes in creating beautiful, intuitive interfaces that users love.",
      avatar: "/professional-designer-portrait.png",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Mike Rodriguez",
      role: "Backend Engineer",
      bio: "Expert in scalable architecture and database optimization for modern applications.",
      avatar: "/professional-engineer-portrait.png",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">DormSpace</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing the way students find and manage dormitory spaces. Our mission is to create a
            seamless, secure, and delightful experience for both room seekers and property owners.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-20">
          <div className="glass rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Our <span className="gradient-text">Mission</span>
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed text-center max-w-4xl mx-auto">
              At DormSpace, we believe that finding the perfect living space shouldn't be stressful. We've built a
              platform that combines cutting-edge technology with human-centered design to make dormitory management
              effortless, transparent, and enjoyable for everyone involved.
            </p>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Trust & Security",
                description:
                  "We prioritize the safety and security of our users through verified profiles and secure transactions.",
              },
              {
                title: "Innovation",
                description:
                  "We continuously evolve our platform with the latest technology to provide the best user experience.",
              },
              {
                title: "Community",
                description:
                  "We foster a supportive community where students and property owners can connect meaningfully.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-4 text-white">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {creators.map((creator, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
                  <img
                    src={creator.avatar || "/placeholder.svg"}
                    alt={creator.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{creator.name}</h3>
                <p className="text-indigo-400 font-medium mb-4">{creator.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{creator.bio}</p>
                <div className="flex justify-center space-x-4">
                  <a href={creator.social.github} className="text-gray-400 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={creator.social.linkedin} className="text-gray-400 hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={creator.social.twitter} className="text-gray-400 hover:text-white transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Footer Message */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-center">
          <div className="glass rounded-2xl p-8">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-4" />
            <p className="text-lg text-gray-300">
              Built with passion and dedication to make student housing better for everyone.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
