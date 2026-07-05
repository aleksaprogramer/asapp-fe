import { Routes, Route } from "react-router-dom"
import Navbar from "./components/layout/Navbar/Navbar"
import InteractiveMap from "./pages/InteractiveMap/InteractiveMap"
import UserGuide from "./pages/UserGuide/UserGuide"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<InteractiveMap />} />
        <Route path="/user-guide" element={<UserGuide />} />
      </Routes>
    </>
  )
}

export default App
