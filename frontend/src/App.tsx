import Login from '../src/pages/Login.tsx';
import {Routes, Route} from 'react-router-dom';
import Dashboard from './pages/Dashboard.tsx';
import { useState } from 'react';
import ProtectedRoute from '../components/ProtectedRoute.tsx';
import AppShell from '../components/AppShell.tsx';
import Expenses from './pages/Expenses.tsx';
import Charts from './pages/Charts.tsx';

function App() {
  const [username, setUsername]= useState<string>('');
  const [password, setPassword]=useState<string>('');


  return (
    <>
      <Routes>
        <Route path='/' element={<Login Username={username} Password={password} setUsername={setUsername} setPassword={setPassword} />} />
        <Route element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/expenses' element={<Expenses />} />
          <Route path='/charts' element={<Charts />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
