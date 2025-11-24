import React from 'react';

function Footer() {
  return (
    <div className="py-16 px-5 lg:px-20 bg-white" id="about">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-10">
          <div>
            <div className="top">
              <div className="flex gap-2 items-center">
                <div className="text-[16px] text-white bg-primary rounded-full w-fit font-bold p-2">
                  MS
                </div>
                <p className="text-xl font-bold">Masarat Wasel</p>
              </div>
              <p className="text-[#808EA3] text-sm mt-4 max-w-[300px]">
                Smart Bus - Student transport tracking and management system for
                educational institutions worldwide
              </p>
              <div className="icons flex gap-3 mt-4 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-facebook 
              cursor-pointer text-[#808EA3] hover:text-[#1877f2] transition"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-twitter
              cursor-pointer text-[#808EA3] hover:text-[#1da1f2] transition"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c0 -.249 1.51 -2.772 1.818 -4.013z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-instagram
              cursor-pointer text-[#808EA3] hover:text-[#405de6] transition"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                  <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                  <path d="M16.5 7.5v.01" />
                </svg>
              </div>
            </div>
            <div className="bottom mt-8">
              <span className="text-[16px] font-semibold">Contact</span>
              <div className="info mt-3 flex flex-col gap-3">
                <div className="flex gap-2.5 items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-mail text-primary size-4"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
                    <path d="M3 7l9 6l9 -6" />
                  </svg>
                  <p className="text-sm text-[#808EA3]">
                    Msaratwasel@gmail.com
                  </p>
                </div>
                <div className="flex gap-2.5 items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-phone text-primary size-4"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                  </svg>
                  <p className="text-sm text-[#808EA3]">+968 9918 9918</p>
                </div>
                <div className="flex gap-2.5 items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-map-pin text-primary size-4"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                  </svg>
                  <p className="text-sm text-[#808EA3]">Muscat, Oman</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="text-[16px] font-semibold mb-2 block">
              Quick Links
            </span>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#about" className="text-base hover:text-primary">
                  About
                </a>
              </li>
              <li>
                <a href="#features" className="text-base hover:text-primary">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-base hover:text-primary">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="text-[16px] font-semibold mb-2 block">
              Support
            </span>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#" className="text-base hover:text-primary">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-base hover:text-primary">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="text-[16px] font-semibold mb-2 block">Legal</span>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#" className="text-base hover:text-primary">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-t-gray-500 pt-8 text-center">
          <p className="text-base mx-auto">
            © 2024 SmartBus. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
