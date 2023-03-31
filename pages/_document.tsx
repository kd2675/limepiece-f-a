import { Html, Head, Main, NextScript } from 'next/document'
import BasicHeader from "@component/modul/common/header/BasicHeader";
import React from "react";

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
          <meta charSet="utf-8" />
          <meta name="google" content="notranslate"/>

      </Head>
      <body>

      <div id="root-modal"></div>
      <Main />
        <NextScript />

      </body>
    </Html>
  )
}
