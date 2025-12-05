import { useState } from "react";
import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import "./Navbar.css"

const categories = [
 { name: "Bombillas", path: "/category/Bombillas" },
 { name: "Torpedo", path: "/category/Torpedo" },
 { name: "Imperial", path: "/category/Imperial" },
 { name: "Camionero", path: "/category/Camionero" },
];

export default function Navbar() {
 const [anchorEl, setAnchorEl] = useState(null);
 const open = Boolean(anchorEl);

 const handleClick = (event) => {
  setAnchorEl(event.currentTarget);
 };

 const handleClose = () => {
  setAnchorEl(null);
 };

 return (
  <nav className="navbar">
   <Link
    to="/"
    className="navbar-brand"
   >
    Les Mathiers
   </Link>

 <div>
  <Button
    id="categories-button"
    aria-controls={open ? "basic-menu" : undefined}
    aria-haspopup="true"
    aria-expanded={open ? "true" : undefined}
    onClick={handleClick}
    style={{ color: "white" }}
  >
 Categorías
 </Button>
 <Menu
 id="categories-menu"
 anchorEl={anchorEl}
 open={open}
 onClose={handleClose}
 MenuListProps={{
 "aria-labelledby": "categories-button",
 }}
  >
{categories.map((cat) => (
 <MenuItem
 key={cat.path}
 onClick={handleClose}
 component={Link}
 to={cat.path}
 >
 {cat.name}
 </MenuItem>
 ))}
</Menu>
 </div>

 <CartWidget />
 </nav> );
}