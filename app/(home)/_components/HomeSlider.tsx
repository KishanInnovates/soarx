"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/bundle";
import Image from "next/image";
import groovyWalkAnimation from "../../../public/images/star.json";
import { Autoplay } from "swiper/modules";
import { BannerImages } from "@/constants/homepage";
import Link from "next/link";
import VerifyMyCertificateButton from "./VerifyMyCertificateButton";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const HomeSlider = () => {
  return (
    <section className="sm:my-12 px-[11%]">
      <div className="items-center gap-5 justify-between">
        <div className="xl:flex gap-16 items-center grid xl:grid-cols-2 grid-cols-1 grid-rows-2">
          <div className="sm:mt-10 mt-20">
            <div className="flex items-center gap-2 pt-16">
              <div className="w-7">
                <Lottie animationData={groovyWalkAnimation} loop={true} />
              </div>
              <div className="text-center text-[#5bcae6] dark:text-[#5bcae6] cursor-pointer">
                {"Engage, Innovate, Elevate"
                  .split("")
                  .map((child, idx) => (
                    <span className={"hoverText sm:text-[23px] text-[18px]"} key={idx}>
                      {child}
                    </span>
                  ))}
              </div>
            </div>
            <h1 className="sm:text-[50px] text-[35px] leading-relaxed font-bold 2xl:text-[70px] md:text-[60px] pt-3">
              SoarX
            </h1>
            <p className="pt-5 text-[20px] lg:text-[25px] min-[1400px]:text-[35px] text-slate-500">
              A nationwide community committed to igniting the potential of students through engaging events, sessions, and hackathons.
            </p>

            {/* BUTTONS FLEX WRAPPER */}
            <div className="flex flex-row sm:flex-row items-start sm:items-center gap-4 mt-10">
              <button className="signInbut">
                <Link href="https://chat.whatsapp.com/J0h5Pe7mRSS0hHkN8RRWHg" className="text-xl">
                  Join Us
                </Link>
              </button>
              <div >
              <VerifyMyCertificateButton />
              </div>
             
            </div>
          </div>

          {/* SLIDER */}
          <div className="w-full flex items-center justify-center mt-[12%] relative">
            <Swiper
              spaceBetween={15}
              slidesPerView={3}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              modules={[Autoplay]}
              centeredSlides={true}
              loop={true}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  centeredSlides: false,
                },
                500: {
                  slidesPerView: 1,
                  spaceBetween: 30,
                },
                640: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                },
              }}
              className="mySwiper banner-swiperjs min-h-[350px] max-w-[200px] sm:max-w-[578px] xl:min-w-[578px]"
            >
              {BannerImages.map((e, index) => (
                <SwiperSlide key={index}>
                  <Image
                    src={e}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="banner-img w-full h-auto"
                    alt="Banner"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSlider;
