import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

export type LinkType = 'push' | 'replace'

export const goCsCenter = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/cs/cscenter',
		})
	}
	return goPage
}

export const goOneOnOne = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/cs/oneonone',
		})
	}
	return goPage
}

export const goNotice = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/cs/notice',
		})
	}
	return goPage
}

export const goNotification = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/cs/notification',
		})
	}
	return goPage
}
