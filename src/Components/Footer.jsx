import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white  rounded-lg shadow-sm m-4">
      <div className="w-full mx-auto max-w-7xl p-4 md:flex md:items-center md:justify-between">
        <span className="text-sm sm:text-center ">
          © 2023{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            Flowbite™
          </a>
          . All Rights Reserved.
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium  sm:mt-0">
          <li>
            <a href="/" className="hover:underline me-4 md:me-6">
              Home
            </a>
          </li>
          <li>
            <a href="/cart" className="hover:underline me-4 md:me-6">
              Cart
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
