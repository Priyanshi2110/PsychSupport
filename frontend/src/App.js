import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ChatBot from './components/ChatBot';
import ScreeningForm from './components/ScreeningForm';
import Appointments from './components/Appointments';
import Forum from './components/Forum';
import ResourceHub from './components/ResourceHub';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import Register from './components/Register';
import NavbarMenu from './components/NavbarMenu';


function App() {
return (
<BrowserRouter>
<NavbarMenu />
<Routes>
<Route path="/" element={<ChatBot />} />
<Route path="/screening" element={<ScreeningForm />} />
<Route path="/appointments" element={<Appointments />} />
<Route path="/forum" element={<Forum />} />
<Route path="/resources" element={<ResourceHub />} />
<Route path="/admin" element={<AdminDashboard />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
</Routes>
</BrowserRouter>
);
}
export default App;