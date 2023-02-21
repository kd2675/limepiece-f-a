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
import { setAuthorizationToken } from '@api/index'
import { authActions } from '@redux/reducers/auth'
import useDidMountEffect from '../hook/useDidMountEffect'
import { alertActions } from '@redux/reducers/alert'
import { motion, AnimatePresence } from 'framer-motion'

export const basicAnimate = {
	initial: {
		opacity: 0,
		transition: {
			type: 'spring',
			stiffness: 260,
			damping: 20,
		},
	},
	animate: {
		opacity: 1,
		transition: {
			type: 'spring',
			stiffness: 260,
			damping: 20,
		},
	},
	exit: {
		opacity: 0,
		transition: {
			type: 'spring',
			stiffness: 260,
			damping: 20,
		},
	},
}

function App({ Component, pageProps }: AppProps) {
	let { store, props } = wrapper2.useWrappedStore(pageProps)
	const [queryClient] = useState(() => new QueryClient())

	const router = useRouter()
	const isToken = store.getState().auth.isToken

	useEffect(() => {
		if (!isToken) {
			store.dispatch(authActions.tokenRefresh())
			console.log('app tokenRefresh')
		}
	}, [router])

	useEffect(() => {
		if (router.pathname.startsWith('/ctf')) {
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
					<AnimatePresence mode={'wait'}>
						<SSRProvider>
							<motion.div key={router.pathname} initial={basicAnimate.initial} animate={basicAnimate.animate} exit={basicAnimate.exit}>
								<Component {...props.pageProps} />
							</motion.div>
							{process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
						</SSRProvider>
					</AnimatePresence>
				</Provider>
			</QueryClientProvider>
		</>
	)
}

export default App
