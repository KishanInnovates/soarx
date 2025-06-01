"use client";

import React from "react";
import Image from "next/image";
import "./styles/Footer.css";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsTelephone } from "react-icons/bs";
import { AiOutlineMail } from "react-icons/ai";
import { useTheme } from "next-themes";
// Import Light and Dark Mode Logos
import LightLogo from "@/public/campusCodeImages/Light Mode - Footer Logo.svg";
import DarkLogo from "@/public/campusCodeImages/Dark Mode - Footer Logo.svg";
import footerLogo from "@/public/campusCodeImages/Footer.svg"; 
import lightLogo from "@/public/campusCodeImages/lightLogo.svg";
import darkLogo from "@/public/campusCodeImages/darkLogo.svg";

const Footer = () => {
  const { theme } = useTheme(); // Get current theme
  return (
    <div>
      <footer className="block bg-[#4BA492] dark:border-t-2 dark:border-gray-800 dark:bg-gradient-to-b dark:from-black dark:to-[#4BA492] lg:pl-20 pl-4 pr-4 lg:pr-20 text-white pt-10">
        <div className="custom-container pl-10 pb-5">
          {/* Component */}
          <div className="flex-row flex items-center justify-between max-[767px]:flex-col max-[767px]:items-start">
            <div className="w-full max-w-[560px] max-[991px]:mr-4 max-[991px]:flex-initial">
              <div className="">
                {/* Dynamically change logo based on theme */}
                <Image
                  src={theme === "dark" ? darkLogo : lightLogo}
                  width={180}
                  height={85}
                  className="h-[50px] sm:h-[65px] md:h-[85px] w-auto"
                  alt="Footer Logo"
                />
              </div>
              <h2 className="pt-3 font-bold text-3xl md:text-5xl -mt-3">
                Rise Together, Soar Higher
              </h2>
            </div>
            <div className="max-[991px]:ml-4 max-[991px]:flex-none max-[767px]: max-[767px]:mt-8">
              <div className="mb-4 flex max-w-[360px] items-center gap-2">
                <FontAwesomeIcon icon={faLocationDot} className="h-[23px]" />{" "}
                <p className="max-[479px]:text-sm">
                  Kurukshetra, Haryana, India 136118
                </p>
              </div>
              <div className="mb-4 flex gap-2 max-w-[360px] items-center">
                <AiOutlineMail className="text-xl font-medium" />{" "}
                <a
                  href="mailto:soarxnetwork@gmail.com"
                  title="email"
                  className="max-[479px]:text-sm"
                >
                  soarxnetwork@gmail.com
                </a>
              </div>
              <div className="mb-4 flex gap-2 max-w-[360px] items-center">
                <BsTelephone className="text-xl font-medium" />
                <a href="tel:+91 8708686261" title="phone-number">
                  {" "}
                  +91 8708686261
                </a>
              </div>
              <div className="social-icons-footer pt-2 flex items-center gap-2">
  <div>
    <Link href="https://www.youtube.com/@campuscodein" target="_blank">
      <FaYoutube className="text-4xl p-2 font-medium hover:fill-white border border-white rounded-full cursor-pointer hover:bg-[#FF0000] hover:border-[#FF0000] ease-in duration-300" />
    </Link>
  </div>

  <div>
    <Link href="https://x.com/campuscodein" target="_blank">
      <div className="border border-white rounded-full cursor-pointer hover:bg-[#1DA1F2] hover:border-[#1DA1F2] ease-in duration-300 flex items-center justify-center w-10 h-10">
        <FaXTwitter className="text-4xl fill-white w-[14px] h-[14px]" />
      </div>
    </Link>
  </div>

  <div>
    <Link href="https://www.linkedin.com/company/campuscodein" target="_blank">
      <FaLinkedinIn className="text-4xl p-2 font-medium hover:fill-white border border-white rounded-full cursor-pointer hover:bg-[#0077b5] hover:border-[#0077b5] ease-in duration-300" />
    </Link>
  </div>

  <div>
    <Link href="https://www.instagram.com/campuscode" target="_blank">
      <FaInstagram className="text-4xl p-2 font-medium hover:fill-white border instagram-footer-button border-white rounded-full cursor-pointer ease-in duration-300" />
    </Link>
  </div>
</div>

            </div>
          </div>
          <div className="pb-6 w-full border-hr md:mt-16"></div>
          <div className="flex-row pb-6 pt-7 flex justify-between items-center max-[991px]:items-center max-[767px]:flex-col text-center max-[767px]:items-start max-[479px]:flex-col-reverse">
            <div className="font-semibold  ease-in-out transition-all duration-300 max-[991px]: max-[479px]:mb-4 max-[991px]:py-1 text-center sm:text-center">
              <Link
                href={"/privacy"}
                className="inline-block font-normal dark:hover:text-black   transition hover:text-slate-500 hover:ease-in-out duration-200 sm:pr-6 lg:pr-12 py-1.5 sm:py-2 pr-6"
              >
                Privacy Policy
              </Link>
              <Link
                href={"/refund-policy"}
                className="inline-block font-normal   transition hover:text-slate-500 dark:hover:text-black  hover:ease-in-out duration-200 sm:pr-6 lg:pr-12 py-1.5 sm:py-2 pr-6"
              >
                Refunds & Cancellation Policy
              </Link>
              <Link
                href={"/terms"}
                className="inline-block font-normal   transition hover:text-slate-500 dark:hover:text-black  hover:ease-in-out duration-200 sm:pr-6 lg:pr-12 py-1.5  sm:py-2 pr-6"
              >
                Terms & Conditons
              </Link>
              {/* <a
                href="#"
                className="inline-block font-normal   transition hover:text-slate-300 sm:pr-6 lg:pr-12 py-1.5 sm:py-2 pr-6"
              >
                Support
              </a>
              <a
                href="#"
                className="inline-block font-normal   transition hover:text-slate-300 sm:pr-6 lg:pr-12 py-1.5 sm:py-2 pr-6"
              >
                Help
              </a> */}
            </div>
            <div className="max-[991px]:flex-none">
              <p className="max-[479px]:text-sm">
                © Copyright 2024. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Footer;
