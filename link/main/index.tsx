import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

export type LinkType = 'push' | 'replace'

export const goMain = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/',
		})
	}
	return goPage
}

export const goPostIns = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/ctf/postins',
		})
	}
	return goPage
}
export const goPostUpd = () => {
	const router = useRouter()
	const goPage = ({ type, id }: { type: LinkType, id:number }) => {
		router[type]({
			pathname: '/ctf/postupd/'+id,
		})
	}
	return goPage
}

export const goDetail = () => {
	const router = useRouter()
	const goPage = ({ type, id }: { type: LinkType, id:number }) => {
		router[type]({
			pathname: '/detail/'+id,
		})
	}
	return goPage
}

export const goLogin = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/login',
		})
	}
	return goPage
}

export const goSignUp = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/signup',
		})
	}
	return goPage
}
