"use client";
import { Montserrat } from "next/font/google";
import Image from "next/image";
import React, { useState } from "react";
import HeadingSecondDsa from "./HeadingSecondDsa";
import ButtonSecondDsa from "./ButtonSecondDsa";


const montserrat = Montserrat({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

function ScrollingToPage() {
  const element = document.getElementById('campus-apply-card');
  if (element) {
    const elementHeight = element.offsetHeight;
    const windowHeight = window.innerHeight;
    const scrollOffset = windowHeight / 2 - elementHeight / 2;
    window.scrollTo({
      top: element.offsetTop - scrollOffset,
      behavior: 'smooth',
    });
  }
}

const HeroSecondDsa = () => {
  return (
    <article className="w-full">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col-reverse md:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="flex-1 space-y-6 t text-left md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Represent SoarX at your Campus
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Organize online and offline events with industry experts, and empower your peers through knowledge and collaboration.
          </p>
          <a onClick={ScrollingToPage} className="inline-block cursor-pointer">
            <button className="signInbut">
              Apply Now
            </button>
          </a>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center items-center">
          <Image
            src="/images/college project-rafiki.svg"
            alt="Campus Ambassadors"
            width={500}
            height={400}
            className="object-contain w-full max-w-md h-auto "
            priority
          />
        </div>
      </div>
    </article>

  );
};

export default HeroSecondDsa;
