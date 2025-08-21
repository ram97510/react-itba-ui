// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Header from './header';
// import SSR from './ssr'; 
// import Home from './home';
// import Case1 from './case1';
// import Login from './login';

// const App = () => {
//   return (
//     <>
//     <Header /> 
  
  
//     <Routes>
//       <Route path="/home" element={<Home />} />
//       <Route path="/letter" element={<SSR />} />
//       <Route path="/Case1" element={<Case1 />} />
//       <Route path="/login" element={<Login />} />
//     </Routes>

//     </>
//   );
// };

// export default App;


// import React, { useState, useEffect } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import Header from './header';
// import SSR from './ssr'; 
// import Home from './home';
// import Case1 from './case1';
// import Login from './login';

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   useEffect(() => {
//     const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
//     setIsLoggedIn(loggedIn);
//   }, []);

//   const handleLogin = () => {
//     setIsLoggedIn(true);
//     localStorage.setItem('isLoggedIn', 'true');
//   };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     localStorage.removeItem('isLoggedIn');
//   };

//   return (
//     <>
//       {isLoggedIn && <Header onLogout={handleLogout} />}
//       <Routes>
//         {isLoggedIn ? (
//           <>
//             <Route path="/home" element={<Home />} />
//             <Route path="/letter" element={<SSR />} />
//             <Route path="/case1" element={<Case1 />} />
//             <Route path="/login" element={<Navigate to="/" />} />
//           </>
//         ) : (
//           <Route path="/login" element={<Login onLogin={handleLogin} />} />
//         )}
//         <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/login"} />} />
//       </Routes>
//     </>
//   );
// };

// export default App;


// import React, { useState, useEffect } from 'react';
// import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
// import Header from './header';
// import SSR from './ssr'; 
// import Home from './home';
// import Case1 from './case1';
// import Login from './login';

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
//     setIsLoggedIn(loggedIn);
//   }, []);

//   const handleLogin = () => {
//     setIsLoggedIn(true);
//     localStorage.setItem('isLoggedIn', 'true');
//   };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     localStorage.removeItem('isLoggedIn');
//   };

//   if (!isLoggedIn && location.pathname !== '/login') {
//     return <Navigate to="/login" />;
//   }

//   return (
//     <>
//       {isLoggedIn && <Header onLogout={handleLogout} />}
//       <Routes>
//         {isLoggedIn ? (
//           <>
//             <Route path="/" element={<Home />} />
//             <Route path="/letter" element={<SSR />} />
//             <Route path="/case1" element={<Case1 />} />
//             <Route path="/login" element={<Navigate to="/" />} />
//           </>
//         ) : (
//           <Route path="/login" element={<Login onLogin={handleLogin} />} />
//         )}
//         <Route path="*" element={<Navigate to={isLoggedIn ? location.pathname : "/login"} />} />
//       </Routes>
//     </>
//   );
// };

// export default App;

import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './header';
import SSR from './ssr'; 
import Home from './home';
import Case1 from './case1';
import Login from './login';
import Inbox from './inbox';
import Template from './template';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [storedRoute, setStoredRoute] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    const storedRoute = localStorage.getItem('storedRoute');
    if (loggedIn && storedRoute) {
      setStoredRoute(storedRoute);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    if (storedRoute) {
      setStoredRoute(null);
      localStorage.removeItem('storedRoute');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    window.location.reload()
  };

  useEffect(() => {
    if (isLoggedIn && location.pathname !== '/login') {
      localStorage.setItem('storedRoute', location.pathname);
    }
  }, [isLoggedIn, location]);

  return (
    <>
      {isLoggedIn && <Header onLogout={handleLogout} />}
      <Routes>
        {isLoggedIn ? (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="/letter" element={<SSR />} />
            <Route path="/case1" element={<Case1 />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/template" element={<Template/>} />
            <Route path="/login" element={<Navigate to="/" />} />
          </>
        ) : (
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
        )}
        <Route path="*" element={<Navigate to={isLoggedIn ? storedRoute || "/home" : "/login"} />} />
      </Routes>
    </>
  );
};

export default App;
