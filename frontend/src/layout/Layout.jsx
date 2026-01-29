import { Outlet} from "react-router";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";

const Layout = () =>{
  const mode = useSelector((state)=>state.theme.mode)
    return (
        <div className={mode === "light" ? "light-theme" : "dark-theme"}>
        <Navbar />
          <main style={{padding:"20px"}}>
            <Outlet />
          </main>
        </div>
    )
}

export default Layout