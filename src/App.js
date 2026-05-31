import './App.css';
import Home from './Home';
import Login from './Login'
import Signin from './Signin'
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
function App() {
  const rout=createBrowserRouter([
    {
      path:"/",
      element:<Home/>
    },
    {
      path:"/Login",
      element:<Login/>
    },
    {
      path:"/Sign",
      element:<Signin/>
    }
  ])

  return (
      <div className="App">
      <RouterProvider router={rout}/>
    </div>
  );
}

export default App;
