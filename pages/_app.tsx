import type { AppProps } from 'next/app'
import SSRProvider from 'react-bootstrap/SSRProvider'
import wrapper2 from '../redux/store/store'
import { Provider } from 'react-redux'
import ToastUtils from '@utils/toastUtil'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'tailwindcss/tailwind.css'
import '@toast-ui/editor/dist/toastui-editor.css';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import '../styles/globals.css'

import { QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { QueryClient } from '@tanstack/query-core'
import process from "process";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


function App({ Component, pageProps }: AppProps) {
	let { store, props } = wrapper2.useWrappedStore(pageProps)
	const [queryClient] = useState(() => new QueryClient())

	return (
		<>
			<QueryClientProvider client={queryClient}>
				<Provider store={store}>
					<ToastUtils />
					<SSRProvider>
						<Component {...props.pageProps} />
						{process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
					</SSRProvider>
				</Provider>
			</QueryClientProvider>
		</>
	)
}

export default App
