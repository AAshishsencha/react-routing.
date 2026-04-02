import Navbar from './pages/Navbar.jsx';
import Home from './pages/Home.jsx';
import Footer from './pages/Footer.jsx';
import Contact from './pages/Contact.jsx'
import Category from './pages/Category.jsx';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>

      <Navbar />


      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/category' element={<Category />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<h1>OOPS ! Page Not Found</h1>} />

      </Routes>



      <Footer />
    </div>
  )
}

export default App