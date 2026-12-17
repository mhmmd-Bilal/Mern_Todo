import HomePage from "./pages/HomePage";
import { Routes,Route } from "react-router-dom";
import CreateTodo from './pages/CreateTodo'
import UpdateTodo from './pages/UpdateTodo'

function App() {

  return (
    <>

    <Routes>

      <Route path="/" element={<HomePage/>}/>

      <Route path="/create" element={<CreateTodo/>}/>

      <Route path="/update/:id" element={<UpdateTodo/>}/>

    </Routes>

    </>
  );
}

export default App;
