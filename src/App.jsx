import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { Login } from './auth/Login'
import { Dashboard } from './components/Dashboard'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Products } from './components/Products'
import { NotFound } from './components/NotFound'
import { logout } from './store/userSlice'

function App() {
  const user = useSelector((state)=>state.user);
  const dispatch = useDispatch();
  

  // this will be rendered after the user has logged in
  if(user.isLoggedIn){
    return (
      <BrowserRouter>
            <header>
                <h2>Dashboard</h2>
                <button onClick={()=>dispatch(logout())}>Logout</button>
            </header>
            <main>
              <Routes>
                <Route path="/" element={<Dashboard/>}/>
                <Route path="*" element={<NotFound/>}/>
                <Route path="/products" element={<Products/>}/>
              </Routes>
            </main>
      </BrowserRouter>
    )
  }else{
    // if any other paths is entered login page will be displayed
    return(
      <Login/>
    )
  }
}

export default App
