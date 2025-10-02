import React, { useState } from "react";
import data from "../restApi.json"; // default import
import { Link } from "react-scroll";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [show, setShow] = useState(false);

  // Safely access navbarLinks
  const links = data?.data?.[0]?.navbarLinks || [];

  return (
    <nav>
      <div className="logo">DODO</div>

      <div className={show ? "navLinks showmenu" : "navLinks"}>
        <div className="links">
          {links.map((element) => (
            <Link
              to={element.link}
              spy={true}
              smooth={true}
              duration={500}
              key={element.id}
            >
              {element.title}
            </Link>
          ))}
        </div>
        <button className="menuBtn">OUR MENU</button>
      </div>

      <div className="hamburger" onClick={() => setShow(!show)}>
        <GiHamburgerMenu />
      </div>
    </nav>
  );
};

export default Navbar;
