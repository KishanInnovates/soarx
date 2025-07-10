import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { IoMdArrowDropdown } from "react-icons/io";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { FaPython } from "react-icons/fa";
import { PiBankDuotone } from "react-icons/pi";
import { usePathname } from "next/navigation";

const InitiativesDropdown = ({ closeMenu }: { closeMenu?: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();

  const handleClickOutside = (event: any) => {
    // @ts-ignore
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div ref={dropdownRef} className="relative w-full z-50 dark:text-white border-none">
      <button
        onClick={toggleDropdown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="p-2"
      >
        <p className="flex items-center gap-x-2 text-2xl">
          Initiatives
          <IoMdArrowDropdown
            className={cn("rotate-0 transition-all duration-300", {
              "rotate-180": hovered,
            })}
          />
        </p>
      </button>
      {/* bg-[#570a95] */}
      {isOpen && (
        <ul className="absolute bg-white dark:bg-gray-800 border-none rounded-lg shadow-lg mt-2">
          {/* <li>
            <Link
              href="/dsa-live-classes"
              className="block px-4 py-2 md:hover:text-primaryPurple hover:text-white rounded-t-lg"
            >
              <p className="flex gap-x-3">
                <Image
                  src="/images/online-learning.png"
                  alt="DSA_Course"
                  width={23}
                  height={23}
                  className="text-white w-[23px] py-0.5"
                />
                <span className="text-2xl text-gray-800 dark:text-white">DSA Live Classes</span>
              </p>
            </Link>
          </li>
          <li>
            <Link
              href="/campus-ambassador"
              className="block px-4 py-2 md:hover:text-primaryPurple hover:text-white"
            >
              <p className="flex gap-x-3 text-2xl">
                <Image
                  src="/images/online-learning.png"
                  alt="DSA_Course"
                  width={23}
                  height={23}
                  className=""
                />
                <span className="text-2xl text-gray-800 dark:text-white">Campus Ambassador Program</span>
              </p>
            </Link>
          </li> */}

          {/* <li>
            <Link
              href="/java-bootcamp"
              className="block px-4 py-2 md:hover:text-primaryPurple"
            >
              <p className="flex gap-x-3 text-2xl">
                <Image
                  src="/images/online-learning.png"
                  alt="Java Bootcamp"
                  width={23}
                  height={23}
                  className="h py-0.5 "
                />
                <span className="text-2xl text-gray-800 dark:text-white">2-Week Java Bootcamp</span>
              </p>
            </Link>
          </li> */}
          {/* <hr /> */}
          <li>
            <Link
              href="/python-bootcamp"
              className="block px-4 py-2 md:hover:text-primaryPurple border-none"
              onClick={() => setIsOpen(false)}
            >
              <p className="flex items-center gap-x-3 text-2xl">
                <FaPython size={24} className="text-gray-800 dark:text-white" />
                <span className="text-2xl text-gray-800 dark:text-white">5 Days Python Bootcamp</span>
              </p>
            </Link>
          </li>
          <hr />
          <li>
            <Link
              href="/chapter-leaders"
              className="block px-4 py-2 md:hover:text-primaryPurple"
              onClick={() => setIsOpen(false)}
            >
              <p className="flex  items-center gap-x-3 text-2xl">
                <PiBankDuotone size={24} className="text-gray-800 dark:text-white" />
                <span className="text-2xl text-gray-800 dark:text-white">Chapter Leader Program</span>
              </p>
            </Link>
          </li>

          <hr />
          <li>
            <Link
              href="/campus"
              className="block px-4 py-2 md:hover:text-primaryPurple"
              onClick={() => setIsOpen(false)}
            >
              <p className="flex items-center gap-x-3 text-2xl">
                <Image
                  src="/images/online-learning.png"
                  alt="Campus Ambassador"
                  width={23}
                  height={23}
                  className="w-[23px]"
                />
                <span className="text-2xl text-gray-800 dark:text-white">Campus Ambassador Program</span>
              </p>
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default InitiativesDropdown;
