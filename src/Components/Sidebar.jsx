import React from "react";
import { FaHome } from "react-icons/fa";
import { FaRegFileAlt } from "react-icons/fa";
import { FaPoll } from "react-icons/fa";
import { FaRegEnvelope } from "react-icons/fa6";
import { FaCog } from "react-icons/fa";

const Sidebar = ({ sidebarToggle }) => {
  return (
    <div
      className={` ${
        sidebarToggle ? "hidden" : "block"} w-64 bg-gray-800 fixed h-full px-4 py-2`}
    >
      <div>
        <h1 className="text-2xl py-2 text-center text-white font-bold">
          Admin Dashboard
        </h1>
      </div>
      <hr />
      <ul className="mt-3 text-white font-bold">
        <li className="mb-2 rounded hover:shadow hover:bg-blue-400 py-2 px-4">
          <a href="/" className="px-3 ">
            <FaHome className="inline-block w-6 h6 mr-3 -mt-2 "></FaHome>
            Home
          </a>
        </li>
        <li className="mb-2 rounded hover:shadow hover:bg-blue-400 py-2 px-4">
          <a href="/" className="px-3 ">
            <FaRegFileAlt className="inline-block w-6 h6 mr-3 -mt-2 "></FaRegFileAlt>
            Blogs
          </a>
        </li>
        <li className="mb-2 rounded hover:shadow hover:bg-blue-400 py-2 px-4">
          <a href="/" className="px-3 ">
            <FaPoll className="inline-block w-6 h6 mr-3 -mt-2 "></FaPoll>
            Reports
          </a>
        </li>
        <li className="mb-2 rounded hover:shadow hover:bg-blue-400 py-2 px-4">
          <a href="/" className="px-3 ">
            <FaRegEnvelope className="inline-block w-6 h6 mr-3 -mt-2 "></FaRegEnvelope>
            Inbox
          </a>
        </li>
        <li className="mb-2 rounded hover:shadow hover:bg-blue-400 py-2 px-4">
          <a href="/" className="px-3 ">
            <FaCog className="inline-block w-6 h6 mr-3 -mt-2 "></FaCog>
            Settings
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
