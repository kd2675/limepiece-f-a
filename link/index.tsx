import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import {RootState} from "@redux/store/store";
import {alertActions} from "@redux/reducers/alert";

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

export const goPostInsRoute = () => {
	const router = useRouter()
	const isToken = useSelector((state:RootState)=>state.auth.isToken);
	const dispatch = useDispatch();
	const goPage = ({ type }: { type: LinkType }) => {
		if (isToken) {
			router[type]({
				pathname: '/ctf/postIns',
			});
		} else {
			dispatch(alertActions.addAlert({msg:'로그인이 필요합니다', type:'danger'}))
		}
	}
	return goPage
}
export const goPostUpdRoute = () => {
	const router = useRouter()
	const goPage = ({ type, id }: { type: LinkType, id:number }) => {
		router[type]({
			pathname: '/ctf/postUpd/'+id,
		})
	}
	return goPage
}

export const goDetailRoute = () => {
	const router = useRouter()
	const goPage = ({ type, id }: { type: LinkType, id:number }) => {
		router[type]({
			pathname: '/detail/'+id,
		})
	}
	return goPage
}

export const goMyPageRoute = () => {
	const router = useRouter()
	const goPage = ({ type}: { type: LinkType}) => {
		router[type]({
			pathname: '/myPage',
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
			pathname: '/signUp',
		})
	}
	return goPage
}
