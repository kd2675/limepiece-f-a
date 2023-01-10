import React from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import BasicCheckBtn from '@component/modul/common/BasicCheckBtn'
import BasicInput from '@component/modul/common/BasicInput'
import { SignUpRegisterSchemaType } from '@schema/signUp'
import { selSignUpEmailCheck, selSignUpNickCheck } from '@api/signUp'
import { signUpActions } from '@redux/reducers/signUp'
import { useDispatch } from 'react-redux'
import { toastActions } from '@redux/reducers/toast'

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpNickInput = (props: PropsType) => {
	const dispatch = useDispatch()
	const { getValues } = useFormContext<SignUpRegisterSchemaType>()

	const check = async () => {
		let values = getValues('userNick')
		if (values.length > 0) {
			let { data } = await selSignUpNickCheck(getValues('userNick'))
			if (data == 1) {
				dispatch(signUpActions.setNickCheckYn('y'))
				dispatch(toastActions.addToast({ msg: '사용 가능한 닉네임입니다.' }))
			} else {
				dispatch(toastActions.addToast({ msg: '중복된 닉네임입니다.' }))
			}
		} else {
			dispatch(toastActions.addToast({ msg: '닉네임을 입력해주세요' }))
		}
	}

	return (
		<>
			<div className="col-span-4 sm:col-span-4">
				<label htmlFor="userNick" className="block text-sm font-medium text-gray-700">
					닉네임
				</label>
				<BasicInput id={'userNick'} autoComplete={'off'} register={props.register}></BasicInput>
			</div>
			<BasicCheckBtn
				checkPromise={() => {
					check()
				}}
			></BasicCheckBtn>
		</>
	)
}

export default SignUpNickInput
