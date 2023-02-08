import { useDispatch, useSelector } from 'react-redux'
import { Toast } from '../redux/types/toastType'
import { SetStateAction, useEffect, useRef } from 'react'
import { RootState } from '../redux/store/store'
import { toastActions } from '@redux/reducers/toast/index'
import AlertInfo from '@component/modul/alert/AlertInfo'
import AlertDanger from '@component/modul/alert/AlertDanger'

const AlertUtil = () => {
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
		dispatch(toastActions.deleteToast())
	}

	return (
		<>
			{toast.length > 0 && (toast[0]?.type == null || toast[0]?.type == 'info') && <AlertInfo msg={toast[0].msg} closeCallback={closeCallback}></AlertInfo>}
			{toast.length > 0 && toast[0]?.type == 'danger' && <AlertDanger msg={toast[0].msg} closeCallback={closeCallback}></AlertDanger>}
			{toast.length > 0 && toast[0]?.type == 'suc' && <AlertDanger msg={toast[0].msg} closeCallback={closeCallback}></AlertDanger>}
			{toast.length > 0 && toast[0]?.type == 'warn' && <AlertDanger msg={toast[0].msg} closeCallback={closeCallback}></AlertDanger>}
		</>
	)
}

export default AlertUtil
