import React from "react";
import Image from "next/image";
import Login_image from "../../../public/images/Programming-amico.svg";
import SigninForm from "./_components/SigninForm";

interface SignInPageProps {
  searchParams: {
    callbackUrl: string;
  };
}

const SignInPage = ({ searchParams }: SignInPageProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center px-5 md:px-20 pt-20 md:pt-24 lg:pt-32">
      <div className="lg:flex lg:flex-row lg:w-full gap-y-7 lg:px-[12%] items-center justify-center">
        <div className="flex justify-center lg:w-1/2">
          <Image
            src={Login_image}
            height={500}
            width={500}
            alt="girl-image"
            className="object-contain max-h-[80vh]"
          />
        </div>
        <div className="flex flex-col items-center lg:w-1/2 p-5 md:p-10">
          <div className="text-[40px] font-semibold mb-4">Sign In</div>
          <SigninForm callbackUrl={searchParams.callbackUrl} />
        </div>
      </div>
    </section>
  );
};

export default SignInPage;
