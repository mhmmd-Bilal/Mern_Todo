import HomePage from "./pages/HomePage";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import CreateTodo from './pages/CreateTodo'
import UpdateTodo from './pages/UpdateTodo'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function App() {

  // The logged-in user (null when logged out). Saved by setCredentials in authSlice.
  const {userData} = useSelector((state) => state.auth);

  return (
    <>

    <Routes>

      {/* Protected routes: logged in -> show the page (Outlet), else go to /login. */}
      <Route element={userData ? <Outlet /> : <Navigate to="/login" replace />}>

        <Route path="/" element={<HomePage/>}/>

        <Route path="/create" element={<CreateTodo/>}/>

        <Route path="/update/:id" element={<UpdateTodo/>}/>

      </Route>

      <Route path="/login" element={<LoginPage/>}/>

      <Route path="/register" element={<RegisterPage/>}/>

    </Routes>

    </>
  );
}

export default App;
