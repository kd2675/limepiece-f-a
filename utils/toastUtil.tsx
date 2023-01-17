import { useDispatch, useSelector } from 'react-redux'
import { Toast } from '../redux/types/toastType'
import { SetStateAction, useEffect, useRef } from 'react'
import { RootState } from '../redux/store/store'
import { toastActions } from '@redux/reducers/toast/index'
import ToastPop from '@component/modul/toast/toastPop'

const ToastUtils = () => {
	let dispatch = useDispatch()
	const toast: Toast[] = useSelector((state: RootState) => state.toast)
	useSelector((state) => state)
	const fire = useRef<SetStateAction<any>>()

	const timeOut = () => {
		fire.current = setTimeout(() => {
			dispatch(toastActions.deleteToast())
		}, 1500)
	}

	useEffect(() => {
		if (toast.length > 0) {
			timeOut()
		}
		return () => {
			clearTimeout(fire.current)
		}
	}, [toast])

	const closeCallback = () => {
		dispatch(toastActions.deleteToast());
	}

	return <>{toast.length > 0 && <ToastPop msg={toast[0].msg} closeCallback={closeCallback}></ToastPop>}</>
}

export default ToastUtils
