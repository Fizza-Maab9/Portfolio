import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState } from "react";
import "./App.css";


import { AppLayout } from "./Component/Layout/AppLayout";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";


const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const handleTheme = () => {
    setDarkMode(!darkMode);
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AppLayout
          darkMode={darkMode}
          handleTheme={handleTheme}
        />
      ),
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/skills",
          element: <Skills />,
        },
        {
          path: "/projects",
          element: <Projects />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
      ],
    },
  ]);

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>
      <RouterProvider router={router} />
    </div>
  );
};

export default App;