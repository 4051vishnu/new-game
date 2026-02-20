import logo from './logo.svg';
import './App.css';
import Nav from './nav/Nav';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Middle from './middle/Middle';
import About from './about/About';
import Contact from './contact/Contact';
import Blog from './blog/Blog';
import Login from './login/Login';
import Signup from './signup/Signup';
import Horror from './horror/Horror';
import Horror1 from './horror/Horror1';
import Race from './race/Race';
import Fight from './fight/Fight';
import Fight1 from './fight/Fight1';
import Race1 from './race/Race1';


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/nav' element={<Nav />} />
          <Route path='/' element={<Middle />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/login' element={<Login />} />
          <Route path='/sign' element={<Signup />} />
          <Route path='/horror' element={<Horror/>}/>
          <Route path='/horror1' element={<Horror1/>}/>
          <Route path='/race' element={<Race/>}/>
          <Route path='/race1' element={<Race1/>}/>
          <Route path='/fight' element={<Fight/>}/>
          <Route path='/fight1' element={<Fight1/>}/>
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
