// "use client"
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
// import { Toaster } from "react-hot-toast"
// import Navbar from "./components/Navbar"
// import Footer from "./components/Footer"
// import Home from "./pages/Home"
// import Login from "./pages/Login"
// import Signup from "./pages/Signup"
// import Profile from "./pages/Profile"
// import FindRoom from "./pages/FindRoom"
// import MyBookings from "./pages/MyBookings"
// import ListRooms from "./pages/ListRooms"
// import AddListing from "./pages/AddListing"
// import MyReviews from "./pages/MyReviews"
// import RoomDetails from "./pages/RoomDetails"
// import FAQ from "./pages/FAQ"
// import About from "./pages/About"
// import "./FlowingMenu.css";
// import "./components/ScrollStack/ScrollStack.css";
// import { AuthProvider, useAuth } from "./context/AuthContext"
// import ScrollToTop from "./components/ScrollToTop"

// function AppContent() {
//   const { user } = useAuth()

//   return (
//     <div className="min-h-screen bg-black/60">
//       <Navbar />
//       <main className="pt-20">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={!user ? <Login /> : <Navigate to="/profile" />} />
//           <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/profile" />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/faq" element={<FAQ />} />

//           {/* Protected Routes */}
//           <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />

//           {/* Renter Routes */}
//           {user?.role === "renter" && (
//             <>
//               <Route path="/find-room" element={<FindRoom />} />
//                <Route path="/room/:id" element={<RoomDetails/>} />
//               <Route path="/my-bookings" element={<MyBookings />} />
//             </>
//           )}

//           {/* Owner Routes */}
//           {user?.role === "owner" && (
//             <>
//               <Route path="/list-rooms" element={<ListRooms />} />
//               <Route path="/add-listing" element={<AddListing />} />
//               <Route path="/my-reviews" element={<MyReviews />} />
//             </>
//           )}

//           <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//       </main>
//       <Footer />
//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 4000,
//           style: {
//             background: "rgba(17, 17, 17, 0.9)",
//             color: "#fafafa",
//             border: "1px solid rgba(255, 255, 255, 0.1)",
//             backdropFilter: "blur(10px)",
//           },
//         }}
//       />
//     </div>
//   )
// }

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <ScrollToTop />
//         <AppContent />
//       </Router>
//     </AuthProvider>
//   )
// }

// export default App















// "use client"
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
// import { Toaster } from "react-hot-toast"
// import Navbar from "./components/Navbar"
// import Footer from "./components/Footer"
// import Home from "./pages/Home"
// import Login from "./pages/Login"
// import Signup from "./pages/Signup"
// import Profile from "./pages/Profile"
// import FindRoom from "./pages/FindRoom"
// import MyBookings from "./pages/MyBookings"
// import ListRooms from "./pages/ListRooms"
// import AddListing from "./pages/AddListing"
// import MyReviews from "./pages/MyReviews"
// import RoomDetails from "./pages/RoomDetails"
// import FAQ from "./pages/FAQ"
// import About from "./pages/About"
// import ContactOwner from "./pages/ContactOwner"
// import "./FlowingMenu.css";
// import "./components/ScrollStack/ScrollStack.css";
// import { AuthProvider, useAuth } from "./context/AuthContext"
// import ScrollToTop from "./components/ScrollToTop"

// function AppContent() {
//   const { user } = useAuth()

//   return (
//     <div className="min-h-screen bg-black/60">
//       <Navbar />
//       <main className="pt-20">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={!user ? <Login /> : <Navigate to="/profile" />} />
//           <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/profile" />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/faq" element={<FAQ />} />

//           {/* Protected Routes */}
//           <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />

//           {/* Renter Routes */}
//           {user?.role === "renter" && (
//             <>
//               <Route path="/find-room" element={<FindRoom />} />
//               <Route path="/room/:id" element={<RoomDetails />} />
//               <Route path="/contact-owner" element={<ContactOwner />} />
//               <Route path="/my-bookings" element={<MyBookings />} />
//             </>
//           )}

//           {/* Owner Routes */}
//           {user?.role === "owner" && (
//             <>
//               <Route path="/list-rooms" element={<ListRooms />} />
//               <Route path="/add-listing" element={<AddListing />} />
//               <Route path="/my-reviews" element={<MyReviews />} />
//             </>
//           )}

//           <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//       </main>
//       <Footer />
//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 4000,
//           style: {
//             background: "rgba(17, 17, 17, 0.9)",
//             color: "#fafafa",
//             border: "1px solid rgba(255, 255, 255, 0.1)",
//             backdropFilter: "blur(10px)",
//           },
//         }}
//       />
//     </div>
//   )
// }

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <ScrollToTop />
//         <AppContent />
//       </Router>
//     </AuthProvider>
//   )
// }

// export default App





















"use client"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Profile from "./pages/Profile"
import FindRoom from "./pages/FindRoom"
import MyBookings from "./pages/MyBookings"
import ListRooms from "./pages/ListRooms"
import AddListing from "./pages/AddListing"
import MyReviews from "./pages/MyReviews"
import RoomDetails from "./pages/RoomDetails"
import FAQ from "./pages/FAQ"
import About from "./pages/About"
import "./FlowingMenu.css";
import "./components/ScrollStack/ScrollStack.css";
import { AuthProvider, useAuth } from "./context/AuthContext"
import ScrollToTop from "./components/ScrollToTop"
import ContactOwner from "./pages/ContactOwner"

function AppContent() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-black/60">
      <Navbar />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/profile" />} />
          <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/profile" />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />

          {/* Protected Routes */}
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />

          {/* Renter Routes */}
          {user?.role === "renter" && (
            <>
              <Route path="/find-room" element={<FindRoom />} />
               <Route path="/room/:id" element={<RoomDetails/>} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/contact-owner" element={<ContactOwner />} />
            </>
          )}

          {/* Owner Routes */}
          {user?.role === "owner" && (
            <>
              <Route path="/list-rooms" element={<ListRooms />} />
              <Route path="/add-listing" element={<AddListing />} />
              <Route path="/edit-listing/:id" element={<AddListing />} />
              <Route path="/my-reviews" element={<MyReviews />} />
            </>
          )}

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(17, 17, 17, 0.9)",
            color: "#fafafa",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
          },
        }}
      />
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </AuthProvider>
  )
}

export default App