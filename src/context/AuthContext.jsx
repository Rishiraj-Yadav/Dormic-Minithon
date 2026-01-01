"use client"

import { createContext, useContext, useState, useEffect } from "react"
import toast from "react-hot-toast"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem("dormUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // Simulate API call
      const users = JSON.parse(localStorage.getItem("dormUsers") || "[]")
      const foundUser = users.find((u) => u.email === email && u.password === password)

      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser
        setUser(userWithoutPassword)
        localStorage.setItem("dormUser", JSON.stringify(userWithoutPassword))
        toast.success("Welcome back!")
        return { success: true }
      } else {
        toast.error("Invalid credentials")
        return { success: false, error: "Invalid credentials" }
      }
    } catch (error) {
      toast.error("Login failed")
      return { success: false, error: error.message }
    }
  }

  const signup = async (userData) => {
    try {
      const users = JSON.parse(localStorage.getItem("dormUsers") || "[]")

      // Check if user already exists
      if (users.find((u) => u.email === userData.email)) {
        toast.error("User already exists")
        return { success: false, error: "User already exists" }
      }

      const newUser = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString(),
        profile: {
          name: userData.name,
          email: userData.email,
          phone: "",
          bio: "",
          avatar: "",
          preferences:
            userData.role === "renter"
              ? {
                  budget: "",
                  location: "",
                  roomType: "",
                  amenities: [],
                }
              : {
                  properties: [],
                  totalListings: 0,
                  rating: 0,
                },
        },
      }

      users.push(newUser)
      localStorage.setItem("dormUsers", JSON.stringify(users))

      const { password: _, ...userWithoutPassword } = newUser
      setUser(userWithoutPassword)
      localStorage.setItem("dormUser", JSON.stringify(userWithoutPassword))

      toast.success("Account created successfully!")
      return { success: true }
    } catch (error) {
      toast.error("Signup failed")
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("dormUser")
    toast.success("Logged out successfully")
  }

  const updateProfile = (profileData) => {
    const updatedUser = { ...user, profile: { ...user.profile, ...profileData } }
    setUser(updatedUser)
    localStorage.setItem("dormUser", JSON.stringify(updatedUser))

    // Update in users array
    const users = JSON.parse(localStorage.getItem("dormUsers") || "[]")
    const userIndex = users.findIndex((u) => u.id === user.id)
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], profile: updatedUser.profile }
      localStorage.setItem("dormUsers", JSON.stringify(users))
    }

    toast.success("Profile updated successfully!")
  }

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
  }

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>
}
