import React from "react";

function Footer() {
  return (
    <>
      <footer className="fixed w-full bg-[#7f22fe] bottom-0 text-white font-semibold shadow-xs max-h-[55px]">
        <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
          <span className="text-sm text-body sm:text-center">
            © 2026{" "}
            <a href="https://flowbite.com/" className="hover:underline">
              Ashtro Dev™
            </a>
            . All Rights Reserved.
          </span>
          <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                Licensing
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact us
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
export default Footer;
