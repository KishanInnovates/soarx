import React from "react";
import Head from "next/head";
import Script from "next/script";
import GoogleAdSense from "./AdSense/GoogleAdSense";

const GoogleAdHeader = () => (
  <>
    <Head>
      <GoogleAdSense pId="5161344263980975" />
    </Head>

    {/* Move Scripts outside of Head */}
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5161344263980975"
      crossOrigin="anonymous"
    />

    <Script async src="https://www.googletagmanager.com/gtag/js?id=G-KXRVL4HNDK" />

    <Script
      id="google-analytics"
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-KXRVL4HNDK');
        `,
      }}
    />
  </>
);

export default GoogleAdHeader;
