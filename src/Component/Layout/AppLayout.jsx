import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

export const AppLayout =({darkMode, handleTheme}) =>{
      return (
        <>
        <Navbar
          darkMode={darkMode}
          handleTheme={handleTheme}/>
        
        <main>
            <Outlet/>
        </main>
        <Footer/>
        </>
      )
    }