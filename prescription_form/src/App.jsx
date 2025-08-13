import {HashRouter, Routes, Route} from 'react-router-dom';
import Login from '../src/Components/Login.jsx';
import Register from '../src/Components/Register.jsx';
import Prescription_form from './Components/pages/Prescription_form.jsx';
import Dashboard from '../src/Components/Dashboard.jsx';
import './App.css'
import '../src/css/main.css';
import '../src/scss/volt.scss';
import MainLayout from './layouts/MainLayout.jsx';
import Sample from './Components/Sample.jsx';
import All_prescription from './Components/pages/All_prescription.jsx';
import Edit_Prescription from './Components/pages/Edit_Prescription.jsx';
import PDF_prescription from './Components/pages/PDF_prescription.jsx';

function App() {
  return (
    <>
      <HashRouter>
        <Routes>

          <Route path='/' element={<Login/>} />
          <Route path='/register' element={<Register/>} />

          <Route path='/dashboard' element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path='/prescription_form' element={<MainLayout><Prescription_form/></MainLayout>} />
          <Route path='/all_prescription' element={<MainLayout><All_prescription /></MainLayout>} />
          <Route path='/edit_prescription/:prescription_id' element={<MainLayout><Edit_Prescription /></MainLayout>} />
          <Route path='/pdf_prescription/:prescription_id' element={<MainLayout><PDF_prescription /></MainLayout>} />
          <Route path='/sample' element={<MainLayout><Sample/></MainLayout>} />
        </Routes>
        </HashRouter>
    </>
  )
}

export default App
