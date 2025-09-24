import { FaBars } from "react-icons/fa6";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { useState } from "react";
const Navbar = ({sidebarToggle,setSidebarToggle}) => {
  const [show, setShow] = useState(false);
  return (
    <nav className="bg-gray-800 px-4 py-3 flex justify-between ">
      <div className="flex items-center text-xl">
        <FaBars className="text-white me-4 cursor-pointer" onClick={()=>setSidebarToggle(!sidebarToggle)}/>
        <span className="text-white font-semibold text-2xl text-center">E-Commerce</span>
      </div>
      <div className="flex items-center gap-x-5">
        <div className="relative md:w-65">
          <span className="relative md:absolute inset-y-0 left-0 flex items-center pl-2">
            <button className="p-2 rounded cursor-pointer focus:outline-none text-white md:text-black md:bg-gray-400 ">
              <FaSearch className="mx-1" />
            </button>
          </span>
          <input
            type="text"
            className="w-full px-4 py-1 pl-12 rounded shadow outline-none hidden md:block bg-white text-black mx-2 "
          />
        </div>
        <div className="text-white">
          {" "}
          <FaBell className="w-6 h-6 cursor-pointer" />
        </div>
        <div className="relative">
          <button
            className="text-white cursor-pointer"
            onClick={() => setShow(!show)}
          >
            <FaUserCircle className="w-6 h-6 mt-1" />
          </button>
          {show && (
            <div className="z-10 top-12 border bg-white right-0  absolute rounded-lg shadow w-24">
              <ul className="py-1text-sm text-gray-950 text-center">
                <li className=" py-1 text-sm font-bold hover:bg-gray-800 hover:text-white rounded">
                  <a href="/">Profile</a>
                </li>
                <li className=" py-1 text-sm font-bold hover:bg-gray-800 hover:text-white rounded">
                  <a href="/">Setting</a>
                </li>
                <li className=" py-1 text-sm font-bold hover:bg-gray-800 hover:text-white rounded">
                  <a href="/">Logout</a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
