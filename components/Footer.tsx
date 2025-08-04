"use client";

import React from "react";
import Image from "next/image";
import "./styles/Footer.css";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaFacebook, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsTelephone } from "react-icons/bs";
import { AiOutlineMail } from "react-icons/ai";
import { useTheme } from "next-themes";
// Import Light and Dark Mode Logos

import lightLogo1 from "@/public/campusCodeImages/lightLogo1.svg";
import darkLogo1 from "@/public/campusCodeImages/darkLogo1.svg";

const Footer = () => {
  const { theme } = useTheme(); // Get current theme
  return (
    <div>
      <footer className="block bg-gradient-to-b from-black to-[#212F42] border-t-2 border-gray-800 lg:pl-20 pl-4 pr-4 lg:pr-20 text-white pt-10">
        <div className="custom-container pl-10 pb-5">
          {/* Component */}
          <div className="flex-row flex items-center justify-between max-[767px]:flex-col max-[767px]:items-start">
            <div className="w-full max-w-[560px] max-[991px]:mr-4 max-[991px]:flex-initial">
              <div className="">
                {/* Dynamically change logo based on theme */}
                <Image
                  src={theme === "dark" ? darkLogo1 : darkLogo1}
                  width={180}
                  height={85}
                  className="h-[60px] sm:h-[70px] md:h-[90px] w-auto mb-4"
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
                  <Link
                    href="https://www.youtube.com/@soarxnetwork"
                    target="_blank"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-white rounded-full cursor-pointer hover:bg-[#FF0000] hover:border-[#FF0000] ease-in duration-300">
                      <FaYoutube className="text-xl fill-white" />
                    </div>
                  </Link>
                </div>
                <div>
                  <Link href="https://x.com/soarxnetwork" target="_blank">
                    <div className="w-12 h-12 flex items-center justify-center border border-white rounded-full cursor-pointer hover:bg-[#1DA1F2] hover:border-[#1DA1F2] ease-in duration-300">
                      <FaXTwitter className="text-xl fill-white" />
                    </div>
                  </Link>
                </div>
                <div>
                  <Link
                    href="https://www.linkedin.com/company/soarxin/"
                    target="_blank"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-white rounded-full cursor-pointer hover:bg-[#0077b5] hover:border-[#0077b5] ease-in duration-300">
                      <FaLinkedinIn className="text-xl fill-white" />
                    </div>
                  </Link>
                </div>
                <div>
                  <Link
                    href="https://www.instagram.com/soarxnetwork"
                    target="_blank"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-white rounded-full cursor-pointer hover:bg-[#E1306C] hover:border-[#E1306C] ease-in duration-300">
                      <FaInstagram className="text-xl fill-white" />
                    </div>
                  </Link>
                </div>
                <div>
                  <Link
                    href="https://www.facebook.com/soarxnetwork/"
                    target="_blank"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-white rounded-full cursor-pointer hover:bg-[#0077b5] hover:border-[#0077b5] ease-in duration-300">
                      <FaFacebook className="text-xl" />
                    </div>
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
                className="inline-block font-normal transition hover:text-[#5bcae6] hover:ease-in-out duration-200 sm:pr-6 lg:pr-12 py-1.5 sm:py-2 pr-6"
              >
                Privacy Policy
              </Link>
              <Link
                href={"/refund-policy"}
                className="inline-block font-normal   transition hover:text-[#5bcae6]  hover:ease-in-out duration-200 sm:pr-6 lg:pr-12 py-1.5 sm:py-2 pr-6"
              >
                Refunds & Cancellation Policy
              </Link>
              <Link
                href={"/terms"}
                className="inline-block font-normal   transition hover:text-[#5bcae6]  hover:ease-in-out duration-200 sm:pr-6 lg:pr-12 py-1.5  sm:py-2 pr-6"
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
