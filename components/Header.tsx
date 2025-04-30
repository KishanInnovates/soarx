"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fade as Hamburger } from "hamburger-react";
import { usePathname, useRouter } from "next/navigation";
import { Admin, User } from "@prisma/client";
import LightLogo from "@/public/campusCodeImages/Light Mode - NavBar Logo.svg";
import DarkLogo from "@/public/campusCodeImages/Dark Mode - NavBar Logo.svg";
import { useTheme } from "next-themes";
import HeaderDropdown from "./HeaderDropdown";
import ButtonAuth from "./ButtonAuth";
import InitiativesDropdown from "./InititiativesDropDown";
import { motion } from "framer-motion";
import ToggleButton from "./Toogle/ToggleButton";

const Header = ({ admin }: User) => {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [UpperInitiative, setUpperInitiative] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setIsClient(true);
  }, [admin]);

  return (
    <header className="mt-6 z-40">
      <div className="container mx-auto px-4">
        <nav className="navbar lg:ml-16 lg:mr-20 rounded-lg dark:border-0 dark:bg-gray-800  flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center">
              <motion.div
                whileHover={{
                  y: [-3, 5, -3, 0], // Creates a bounce effect on hover
                  transition: {
                    duration: 0.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                  },
                }}
              >
                <a href="https://www.campuscode.in/"></a>
                <Image
                  src={theme === "dark" ? DarkLogo : LightLogo} // Dynamically switch logo
                  width={150} // Adjust width as needed
                  height={50} // Adjust height as needed
                  className="h-[45px] sm:h-[50px] md:h-[58px] w-auto"
                  alt="Header Logo"
                />
              </motion.div>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            <ul className="flex items-center text-textColor dark:text-white font-medium space-x-4">
              <li
                className={
                  pathname === "/" ? "bg-[#9241d40d] rounded-lg" : "rounded-lg"
                }
              >
                <Link
                  className="hover:text-[#4BA492] hover:transition-all ease-in-out duration-300 p-2"
                  href="/"
                >
                  Home
                </Link>
              </li>

              <li
                className={
                  pathname.includes("/events")
                    ? "bg-[#9241d40d] rounded-lg"
                    : "rounded-lg"
                }
              >
                <Link
                  className="hover:text-[#4BA492] p-2"
                  href="/events"
                  prefetch={true}
                >
                  Events
                </Link>
              </li>

              {/* <li
                className={
                  pathname.includes("/jobs")
                    ? "bg-[#9241d40d] rounded-lg text-purple-500"
                    : "rounded-lg"
                }
              >
                <Link className="hover:text-primaryPurple p-2" href="/jobs">
                  Jobs
                </Link>
              </li> */}

              <HeaderDropdown />

              {admin && admin !== Admin.User && (
                <li
                  className={
                    pathname.includes("/admin")
                      ? "bg-[#9241d40d] rounded-lg"
                      : "rounded-lg"
                  }
                >
                  <Link className="hover:text-[#4BA492] p-2" href="/admin">
                    Admin
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="flex items-center gap-x-5">
         <ToggleButton/>
            <span className="hidden md:flex">
              {/* <Pythonbootcamp /> */}
              <ButtonAuth />
            </span>
            <div className="md:hidden">
              <Hamburger
                toggled={showNavbar}
                toggle={setShowNavbar}
                distance="md"
                size={25}
              />
            </div>
          </div>
        </nav>

        {showNavbar && (
          <div className="md:hidden ease-in-out delay-200 shadow-2xl bg-white dark:bg-gray-800 rounded-lg p-4 mt-2">
            <ul className="flex flex-col space-y-4 text-2xl text-black dark:text-white  font-medium">
              <li
                className={
                  pathname === "/" ? "bg-[#9241d40d] rounded-lg" : "rounded-lg"
                }
              >
                <Link
                  className="md:hover:text-[#4BA492] hover:transition-all ease-in-out duration-300 p-2"
                  href="/"
                >
                  Home
                </Link>
              </li>

              <li
                className={
                  pathname.includes("/events")
                    ? "bg-[#9241d40d] rounded-lg"
                    : "rounded-lg"
                }
              >
                <Link
                  className="md:hover:text-[#4BA492] p-2"
                  href="/events"
                  prefetch={true}
                >
                  Events
                </Link>
              </li>

              {/* <li
                className={
                  pathname.includes("/jobs")
                    ? "bg-[#9241d40d] rounded-lg text-purple-500"
                    : "rounded-lg"
                }
              >
                <Link
                  className="md:hover:text-primaryPurple p-2"
                  href="/jobs"
                >
                  Jobs
                </Link>
              </li> */}

              <p>
                <span>
                  <InitiativesDropdown />
                </span>
              </p>

              {admin && admin !== Admin.User && (
                <li
                  className={
                    pathname.includes("/admin")
                      ? "bg-[#9241d40d] rounded-lg"
                      : "rounded-lg"
                  }
                >
                  <Link className="md:hover:text-[#4BA492] p-2" href="/admin">
                    Admin
                  </Link>
                </li>
              )}

              <li>
                {/* <Pythonbootcamp /> */}
                <ButtonAuth />
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
