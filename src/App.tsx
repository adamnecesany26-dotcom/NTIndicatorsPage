import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MainLayout } from "@/layouts/MainLayout"
import { LandingPage } from "@/pages/LandingPage"
import { ProductDetailPage } from "@/pages/ProductDetailPage"
import { AboutPage } from "@/pages/AboutPage"
import { TutorialPage } from "@/pages/TutorialPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/tutorial" element={<TutorialPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
