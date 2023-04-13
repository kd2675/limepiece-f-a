import type { AppProps } from 'next/app'
import SSRProvider from 'react-bootstrap/SSRProvider'
import wrapper2, { RootState } from '../redux/store/store'
import { Provider, useDispatch, useSelector } from 'react-redux'
import AlertUtil from '@utils/alertUtil'

import 'tailwindcss/tailwind.css'
import '@toast-ui/editor/dist/toastui-editor.css'

import 'swiper/css'
import 'swiper/css/lazy'
import 'swiper/css/scrollbar'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import '../styles/globals.css'

import { QueryClientProvider } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { QueryClient } from '@tanstack/query-core'
import process from 'process'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useRouter } from 'next/router'
import { authActions } from '@redux/reducers/auth'
import { alertActions } from '@redux/reducers/alert'
import useDidMountEffect from '../hook/useDidMountEffect'
import Head from 'next/head'
import { useInsSiteVisit } from '@query/site/mutate'
import os from 'os'
import { UserInfoType } from '@api/auth'
import isServer from '@utils/is-next-server'
import { ToolkitStore } from '@reduxjs/toolkit/src/configureStore'

function App({ Component, ...pageProps }: AppProps) {
	let { store, props } = wrapper2.useWrappedStore(pageProps)
	const [queryClient] = useState(() => new QueryClient())

	const router = useRouter()
	const isToken = store.getState().auth.isToken

	useEffect(() => {
		if (router.pathname == '/404') {
			return
		}
		if (!isToken) {
			store.dispatch(authActions.tokenRefresh())
			console.log('app tokenRefresh')
		}
	}, [router.pathname])

	useDidMountEffect(() => {
		if (router.pathname.startsWith('/ctf') || router.pathname.includes('/ctf')) {
			console.log(isToken)
			if (!isToken || isToken == 'n') {
				router.replace('/login')
				store.dispatch(alertActions.addAlert({ msg: '로그인이 필요합니다', type: 'danger' }))
			}
		}
	}, [router, isToken])

	//스크롤 유지
	// useEffect(() => {
	// 	window.history.scrollRestoration = 'auto'
	//
	// 	const cacheScrollPositions: Array<[number, number]> = []
	// 	let shouldScrollRestore : null | {x: number; y: number}
	//
	// 	router.events.on('routeChangeStart', () => {
	// 		cacheScrollPositions.push([window.scrollX, window.scrollY])
	// 	})
	//
	// 	router.events.on('routeChangeComplete', () => {
	// 		if (shouldScrollRestore) {
	// 			const {x, y} = shouldScrollRestore
	// 			window.scrollTo(x, y)
	// 			shouldScrollRestore = null
	// 		}
	// 		window.history.scrollRestoration = 'auto'
	// 	})
	//
	// 	router.beforePopState(() => {
	// 		if (cacheScrollPositions.length > 0) {
	// 			const scrollPosition = cacheScrollPositions.pop()
	// 			if (scrollPosition) {
	// 				shouldScrollRestore = {
	// 					x: scrollPosition[0],
	// 					y: scrollPosition[1]
	// 				}
	// 			}
	// 		}
	// 		window.history.scrollRestoration = 'manual'
	// 		return true
	// 	})
	// }, [])

	return (
		<>
			<QueryClientProvider client={queryClient}>
				<Provider store={store}>
					<AlertUtil />
					<SSRProvider>
						<Head>
							<title>LIMEPiece</title>
						</Head>
						<Component {...props.pageProps} key={router.pathname} />
						{process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
					</SSRProvider>
				</Provider>
			</QueryClientProvider>
		</>
	)
}

App.getInitialProps = wrapper2.getInitialPageProps((store) => async (context: any) => {
	const { ctx, Component } = context
	let dev = null
	let pageProps = {
		store: {},
	}
	console.log('1')

	const pathname = ctx.pathname
	const { req, res } = ctx

	await redirectUrl(store, ctx)

	if (Component.getInitialProps) {
		let initProps = await Component.getInitialProps(ctx)
		pageProps = { ...initProps, store: store }
	} else {
		pageProps = { ...pageProps, store }
	}
	return {
		pageProps: {
			...pageProps,
			pathname: ctx.pathname,
			dev: dev,
		},
	}
})

export default App
const redirectUrl = async (store: ToolkitStore, ctx: any) => {
	const pathname = ctx.pathname
	const member = store.getState().auth.userInfo
	const urlCheck = (member: UserInfoType, pathname: string): { redirectPathname: string } => {
		// 로그인 예외 리스트
		const LOGIN_EXCEPTED_LIST = ['/', '/login', '/postIns', 'myPage', 'postUpd']
		// 로그인 되어있을때 들어가면 안되는 페이지 리스트
		const TURN_OVER_LIST = ['/login']

		const isLoginExcepted = LOGIN_EXCEPTED_LIST.includes(pathname)
		const isTurnOver = TURN_OVER_LIST.includes(pathname)

		// 로그인 체크
		if (member && member?.userBlock == 'n') {
			return {
				redirectPathname: isTurnOver ? '/' : '',
			}
		}

		return {
			redirectPathname: isLoginExcepted ? '' : '/',
		}
	}

	const checkResult = urlCheck(member, pathname)
	if (checkResult.redirectPathname) {
		if (isServer()) {
			ctx.res.writeHead(307, {
				// Location: `https://${ctx.req.headers.host}${checkResult.redirectPathname}`,
				Location: `http://${ctx.req.headers.host}${checkResult.redirectPathname}`,
			})
			ctx.res.end()
		} else {
			location.replace(checkResult.redirectPathname)
		}
		await store.dispatch(alertActions.addAlert({ msg: '로그인이 필요합니다.', type: 'danger' }))
		await new Promise((resolve, reject) => {})
	}
}
