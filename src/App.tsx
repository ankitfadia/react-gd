// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

 import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
 import Home from './pages/Home';
 import Login from './pages/Login';
 import Signup from './pages/Signup';
 import Dashboard from './pages/Dashboard';
 import Adduser from './pages/Adduser';
 import Userlist from './pages/Userlist';
 import Addbook from './pages/Addbook';
 import Booklist from './pages/Booklist';
 import Edituser from './pages/Edituser';
 import Editbook from './pages/Editbook';
 import Profileuser from './pages/Profileuser';
 import PrivateRoute from './components/PrivateRoute';

function App(){
  return (
    
    <Router>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/adduser" element={<PrivateRoute><Adduser /></PrivateRoute>} />
          <Route path="/userlist" element={<PrivateRoute><Userlist /></PrivateRoute>} />
          <Route path="/edit-user/:id" element={<PrivateRoute><Edituser /></PrivateRoute>} />
          <Route path="/booklist" element={<PrivateRoute><Booklist /></PrivateRoute>} />
          <Route path="/edit-book/:id" element={<PrivateRoute><Editbook /></PrivateRoute>} />
          <Route path="/addbook" element={<PrivateRoute><Addbook /></PrivateRoute>} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/profile/:id" element={<PrivateRoute><Profileuser /></PrivateRoute>} />
        </Routes>

    </Router>
     
    );
}
export default App;















// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
