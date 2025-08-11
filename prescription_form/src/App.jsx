import {HashRouter, Routes, Route} from 'react-router-dom';
import Login from '../src/Components/Login.jsx';
import Prescription_form from './Components/pages/Prescription_form.jsx';
import Dashboard from '../src/Components/Dashboard.jsx';
import './App.css'
import '../src/css/main.css';
import '../src/scss/volt.scss';
import MainLayout from './layouts/MainLayout.jsx';
import Sample from './Components/Sample.jsx';

function App() {
  return (
    <>
      <HashRouter>
        <Routes>
          <Route path='/' element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path='/prescription_form' element={<MainLayout><Prescription_form/></MainLayout>} />
          <Route path='/sample' element={<MainLayout><Sample/></MainLayout>} />
        </Routes>
        </HashRouter>
    </>
  )
}

export default App
