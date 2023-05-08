import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@redux/store/store'
import { alertActions } from '@redux/reducers/alert'

export type LinkType = 'push' | 'replace'

export const goMainRoute = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/',
		})
	}
	return goPage
}

export const goFeedInsRoute = () => {
	const router = useRouter()
	const isToken = useSelector((state: RootState) => state.auth.isToken)
	const dispatch = useDispatch()
	const goPage = ({ type }: { type: LinkType }) => {
		console.log(isToken)
		if (isToken === 'y') {
			router[type]({
				pathname: '/feed/ins',
			})
		} else {
			dispatch(alertActions.addAlert({ msg: '로그인이 필요합니다', type: 'danger' }))
		}
	}
	return goPage
}
export const goFeedUpdRoute = () => {
	const router = useRouter()
	const goPage = ({ type, id }: { type: LinkType; id: number }) => {
		router[type]({
			pathname: '/feed/upd/' + id,
		})
	}
	return goPage
}

export const goFeedDetailRoute = () => {
	const router = useRouter()
	const goPage = ({ type, id }: { type: LinkType; id: number }) => {
		router[type]({
			pathname: '/feed/detail/' + id,
		})
	}
	return goPage
}

export const goMyPageRoute = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/my/page',
		})
	}
	return goPage
}

export const goLoginRoute = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/login',
		})
	}
	return goPage
}

export const goSignUpRoute = () => {
	const router = useRouter()
	const goPage = ({ type }: { type: LinkType }) => {
		router[type]({
			pathname: '/join',
		})
	}
	return goPage
}
