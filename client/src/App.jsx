import React, { useState } from "react"
import Sidebar from "./components/Sidebar"
import { Route, Routes } from "react-router-dom"
import ChatBox from "./components/ChatBox"
import Credits from "./pages/Credits"
import Community from "./pages/Community"
import { assets } from "./assets/assets"
import "./assets/prism.css"
import Loading from "./pages/Loading"
import { useAppContext } from "./context/AppContext"
import Login from "./pages/Login"

const App = () => {
  const { user } = useAppContext()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {!isMenuOpen && user && (
        <img
          src={assets.menu_icon}
          className="absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert"
          onClick={() => setIsMenuOpen(true)}
        />
      )}

      {user ? (
        <div className="dark:bg-gradient-to-b from-[#241224] to-[#000000] dark:text-white">
          <div className="flex h-screen w-screen">
            <Sidebar
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
            />

            <div className="flex-1 overflow-hidden">
              <Routes>
                <Route path="/" element={<ChatBox />} />
                <Route path="/credits" element={<Credits />} />
                <Route path="/community" element={<Community />} />
                {/* ✅ IMPORTANT */}
                <Route path="/loading" element={<Loading />} />
              </Routes>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-b from-[#443944] to-[#000000] flex items-center justify-center min-h-screen w-screen">
          <Login />
        </div>
      )}
    </>
  )
}

export default App
