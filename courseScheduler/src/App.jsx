import {Routes, Route} from "react-router-dom";
import NavBar from './components/NavBar.jsx';
import RequireAuth from "./components/RequireAuth.jsx";
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

function App() {
  return (
    <div className="container-lg">
        <div className="mb-3">
            <NavBar/>
        </div>
        <div>
            <Routes>
                <Route path="/" element={
                    <RequireAuth>
                        <HomePage/>
                    </RequireAuth>
                }/>
                <Route path="/about" element={<AboutPage/>}/>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/register" element={<RegisterPage/>}/>
            </Routes>
        </div>
    </div>
  )
}

export default App
