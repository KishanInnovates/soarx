import React from 'react';
import Head from 'next/head';
import GoogleAdSense from './AdSense/GoogleAdSense';
import Script from "next/script";

const GoogleAdHeader = () => (
  <Head>
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5161344263980975"
      crossOrigin="anonymous"
    ></Script>
    <Script
      async
      src="https://www.googletagmanager.com/gtag/js?id=G-KXRVL4HNDK"
    ></Script>
    <Script
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-KXRVL4HNDK');
        `,
      }}
    />
      <GoogleAdSense pId="5161344263980975"/>

  </Head>
);

export default GoogleAdHeader;
