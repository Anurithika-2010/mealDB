import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Meals from './components/Meals';
import MealDetails from './components/MealDetails';
import About from './components/About';

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route path='/' element={<Home />} />

        <Route path='/meals' element={<Meals />} />

        <Route path='/meal/:id' element={<MealDetails />} />

        <Route path='/about' element={<About />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;