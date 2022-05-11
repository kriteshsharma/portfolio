import "./topbar.scss";
import {Person,Mail,Work} from "@material-ui/icons" ;
export default function Topbar({menuOpen , setMenuOpen}) {
  return (
    <div className={"topbar " + (menuOpen && "active")}>
        <div className="wrapper">
            <div className="left">
            <a href="#intro" className="logo">Home</a>
            <div className="itemContainer">
            <Person className="icon"/>
            <span>+91 78760 18835</span>
            </div>

            <div className="itemContainer">
            <Mail className="icon"/>
            <span>kriteshsharma@gmail.com</span>
            </div>

            <div className="itemContainer">
            <Work className="icon"/>
            <span>Download Resume</span>
            </div>

            </div>
           
            <div className="right">
              <div className="hamburger" onClick={()=>setMenuOpen(!menuOpen)}>
                <span className="line1"> </span>
                <span className="line2"> </span>
                <span className="line3"> </span>
              </div>
            </div>
        </div>
        
    </div>
  )
}
