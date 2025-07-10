"use client";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { RxDropdownMenu } from "react-icons/rx";
import { IoMdArrowDropdown } from "react-icons/io";
import { truncateWord } from "@/utils/truncateWord";
import Image from "next/image";
import { FaPython, FaUser } from "react-icons/fa";
import { PiBankDuotone } from "react-icons/pi";
import { FaCode } from "react-icons/fa";
import { useRouter } from "next/navigation";

// Then use image: <FaCode size={24} />

const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

const dsa = [
  /*{
    name: "DSA Live Classes",
    desc: "Master DSA: Join Live Classes Now!",
    code: "/dsa-live-classes",
    image: "/images/online-learning.png",
  },*/
  // {
  //   name: "Campus Ambassador Program",
  //   desc: "Campus Leaders: Join as an Ambassador!",
  //   code: "/campus-ambassador",
  //   image: "/images/announcer.png",
  // },
  // {
  //   name: "2-Week Java Bootcamp",
  //   desc: "Master Java: Join Live Classes!",
  //   code: "/java-bootcamp",
  //   image: "/images/online-learning.png",
  // },
  {
    name: "5 Day Python Bootcamp",
    desc: "Master Python: Join Live Classes!",
    code: "/python-bootcamp",
    image: <FaPython size={24} />,
  },
  {
    name: "Chapter Leader Program",
    desc: "Represent us at your college",
    code: "/chapter-leaders",
    image: <PiBankDuotone size={24} />,
  },
  {
    name: "Campus Ambassador Program",
    desc: "Be the face of SoarX in your college!",
    code: "/campus", // 👈 Make sure this matches your actual route
    image: <FaUser size={24} />,
  },

  //   {
  //   name: " 45-Day Web Development Training + Internship",
  //   desc: "Learn Web Dev & Get Internship Experience!",
  //   code: "/training-internship",
  //   image: <FaCode size={23} className="mt-1" />,

  // },
];

const HeaderDropdown = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [_, setSelectedDsa] = useState<null | typeof dsa>(null);
  const [hovered, setHovered] = useState(false);

  const actualDsa = dsa.find((d) => d.code === pathname);

  useEffect(() => {
    if (pathname.includes(actualDsa?.code!)) {
      setSelectedDsa(null);
    }
  }, [pathname, actualDsa]);


  return (
    <li
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative  hover:cursor-pointer"
    >
      <div>
        <div
          className="relative flex items-center gap-2 hover:cursor-pointer"
          onClick={() => {
            if (isMobile) setHovered((prev) => !prev);
          }}
        >
          <p
            className={cn("select-none truncate", {
              "text-[#5bcae6]": hovered,
            })}
          >
            Initiatives
          </p>

          <span>
            <IoMdArrowDropdown
              className={cn("rotate-0 transition-all duration-300", {
                "rotate-180": hovered,
              })}
            />
          </span>
        </div>
      </div>
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="container-dropdown-nav"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring" }}
          >
            {/* {dsa.map((d) => {
              return (
                <div key={d.name}>
                  <Link
                    href={d.code}
                    className={cn(
                      "hover:text-primaryPurple transition-all ease-in-out duration-200 text-sm",
                      {
                        "text-primaryPurple": pathname.includes(d.code),
                      }
                    )}
                  >
                    {d.name}
                  </Link>
                </div>
              );
            })} */}

            <div className="w-screen tracking-normal max-w-sm flex-auto overflow-hidden rounded-lg dark:bg-gray-800 bg-white text-sm leading-6 shadow-lg ring-1 ring-gray-900/5">
              {dsa.map((d) => {
                return (
                  < div
  key = { d.name }
                onClick = {() => {
                router.push(d.code);
  }}
              className={cn(
                "transition-all ease-in-out duration-200 text-sm cursor-pointer",
                {
                  "text-[#4BA492]": pathname.includes(d.code),
                }
              )}
>
              <div className="group relative flex gap-x-6 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 ease-in-out transition-all duration-300">
                <div className="mt-1 flex h-11 w-11 flex-none  items-center justify-center rounded-lg">
                  {d.image}
                </div>
                <div>
                  <div className="font-semibold dark:text-white">
                    {d.name}
                    <span className="absolute inset-0" />
                  </div>
                  <p className="mt-1 font-normal text-sm dark:text-white hover:text-purple-600">{d.desc}</p>
                </div>
              </div>
            </div>

                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export default HeaderDropdown;