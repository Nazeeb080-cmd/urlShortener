import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import UserRegister from './pages/UserRegister.jsx'
import UserLogin from './pages/UserLogin.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import UserUrls from './Components/UserUrls.jsx'
import ProtectionWrapper from './Components/ProtectionWrapper.jsx'



const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/register' element={<UserRegister />} />
        <Route path='/login' element={<UserLogin />} />
        <Route path='/dashboard' element={<ProtectionWrapper><DashboardPage/></ProtectionWrapper>} />
        <Route path='/userUrls' element={<ProtectionWrapper><UserUrls /></ProtectionWrapper>} />
      </Routes>
    </div>
  )
}

export default App
