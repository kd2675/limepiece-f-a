import { Html, Head, Main, NextScript } from 'next/document'
import React from 'react'

export default function Document() {
	return (
		<Html lang="ko">
			<Head>
				<base href="/" />
				<meta charSet="utf-8" />
				<link rel="shortcut icon" type="image/x-icon" href="/favicon.ico" />
				<meta name="google" content="notranslate" />
			</Head>
			<body>
				<div id="root-modal"></div>
				<Main />
				<NextScript />
			</body>
		</Html>
	)
}
