// import React from "react";
// import { Link, Routes, Route } from 'react-router-dom';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Accountsetup from './pages/Accountsetup.jsx';
// import Dashboard from './pages/Dashboard';
// import NotFound from "./pages/NotFound.jsx";

// export default function App() {
//   console.log('App rendered');

//   return (
//     <div className="app" style={{background:'#fff', color:'#111', minHeight:'100vh', padding:24, maxWidth: '1800px'}}>
//       <header style={{display:'flex', gap:12, alignItems:'center', marginBottom:16}}>
//         <nav style={{marginLeft:12}}>
//           <Link to="/login" style={{marginRight:8}}>Login</Link>
//           <Link to="/register" style={{marginRight:8}}>Register</Link>
//           <Link to="/accountsetup" style={{marginLeft:8}}>Account Setup</Link>
//           <Link to="/dashboard" style={{marginLeft:8}}>Dashboard</Link>
          
//         </nav>
//       </header>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/accountsetup" element={<Accountsetup />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//       </Routes>
//       {/* <div>Footer</div> */}
      
//     </div>
//   );
// }


import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Accountsetup from "./pages/Accountsetup";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

export default function App() {
  console.log("✅ App rendered");

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <nav style={{ padding: 16 }}>
        <Link to="/login">Login</Link>{" | "}
        <Link to="/register">Register</Link>{" | "}
        <Link to="/accountsetup">Account Setup</Link>{" | "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/accountsetup" element={<Accountsetup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
