import {useState} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';

import {AuthProvider} from './components/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Courses from './pages/Courses';
import MyCourses from './pages/MyCourses';
import Login from './pages/Login';
import Registro from './pages/Registro';
import PrivacyDisclosure from './pages/PrivacyDisclosure';
import FAQ from './pages/FAQ';
import {courses} from './database/coursesData';

export default function App(){
  const [searchQuery, setSearchQuery]=useState('');

  return(
    <AuthProvider>
      <BrowserRouter>
        <Navbar courses={courses} searchQuery={searchQuery} onSearchChange={setSearchQuery}/>
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Courses searchQuery={searchQuery}/>}/>
            <Route path="/cursos-inscritos" element={<MyCourses/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/registro" element={<Registro/>}/>
            <Route path="/aviso-privacidad" element={<PrivacyDisclosure/>}/>
            <Route path="/faq" element={<FAQ/>}/>
          </Routes>
        </main>
        <Footer/>
      </BrowserRouter>
    </AuthProvider>
  );
}