import Header from "./components/Header";
import Slider from "./components/Slider";
import Footer from "./components/Footer";
import Product from "./components/Product";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Services from "./pages/Service";
import Contact from "./pages/Contact";
import PageNotFound from "./components/PageNotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-1">
          <div className="col-12">
            <Header />
          </div>
        </div>

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="row">
                  <div className="col-12">
                    <Slider />
                  </div>
                </div>

                <div className="container my-3 gap-5">
                  <div className="row mb-2">
                    <div className="col-sm-6 col-md-4 col-lg-3">
                      <Product
                        imgSrc="/img/r.png"
                        title="Rajasthan"
                        text="Experience the royal charm of Rajasthan, where vibrant palaces, majestic forts, and endless deserts reveal a rich cultural heritage."
                        btnText="Explore"
                      />
                    </div>

                    <div className="col-sm-6 col-md-4 col-lg-3">
                      <Product
                        imgSrc="/img/k.png"
                        title="Kashmir"
                        text="Discover the enchanting beauty of Kashmir, where snow-capped peaks frame lush valleys and crystal-clear lakes."
                        btnText="Explore"
                      />
                    </div>

                    <div className="col-sm-6 col-md-4 col-lg-3">
                      <Product
                        imgSrc="/img/o.png"
                        title="Ooty"
                        text="Escape to the serene hill station of Ooty, nestled in the Nilgiri Mountains."
                        btnText="Explore"
                      />
                    </div>

                    <div className="col-sm-6 col-md-4 col-lg-3">
                      <Product
                        imgSrc="/img/g.png"
                        title="Goa"
                        text="Unwind in the tropical paradise of Goa, where golden beaches meet lively nightlife and a rich Portuguese heritage."
                        btnText="Explore"
                      />
                    </div>
                  </div>
                </div>
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>

        {/* Footer */}
        <div className="row">
          <div className="col-12">
            <Footer />
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
