import { useDispatch, useSelector } from 'react-redux'
import { Toast } from '../redux/types/toastType'
import { SetStateAction, useEffect, useRef } from 'react'
import { RootState } from '../redux/store/store'
import { toastActions } from '@redux/reducers/toast/index'
import AlertInfo from '@component/modul/alert/AlertInfo'
import AlertDanger from '@component/modul/alert/AlertDanger'
import AlertSuc from '@component/modul/alert/AlertSuc'
import AlertWarn from '@component/modul/alert/AlertWarn'
import BasicAlert from '@component/modul/common/BasicAlert'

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
			{toast.length > 0 && toast[0]?.type == null && <BasicAlert msg={toast[0].msg} closeCallback={closeCallback}></BasicAlert>}
			{toast.length > 0 && toast[0]?.type == 'info' && <AlertInfo msg={toast[0].msg} closeCallback={closeCallback}></AlertInfo>}
			{toast.length > 0 && toast[0]?.type == 'danger' && <AlertDanger msg={toast[0].msg} closeCallback={closeCallback}></AlertDanger>}
			{toast.length > 0 && toast[0]?.type == 'suc' && <AlertSuc msg={toast[0].msg} closeCallback={closeCallback}></AlertSuc>}
			{toast.length > 0 && toast[0]?.type == 'warn' && <AlertWarn msg={toast[0].msg} closeCallback={closeCallback}></AlertWarn>}
		</>
	)
}

export default AlertUtil
