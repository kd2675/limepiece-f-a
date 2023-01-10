import React, { useEffect, useState } from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import BasicCheckBtn from '@component/modul/common/BasicCheckBtn'
import BasicInput from '@component/modul/common/BasicInput'
import { selSignUpEmailCheck } from '@api/signUp'
import { UseFormReturn } from 'react-hook-form/dist/types'
import { SignUpRegisterSchemaType } from '@schema/signUp'
import {useDispatch, useSelector} from 'react-redux'
import { signUpActions } from '@redux/reducers/signUp'
import { toastActions } from '@redux/reducers/toast'
import {RootState} from "@redux/store/store";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpEmailInput = (props: PropsType) => {
	let dispatch = useDispatch()

	let emailCheckYn = useSelector((state: RootState) => state.signUp.emailCheckYn);
	const { getValues } = useFormContext<SignUpRegisterSchemaType>()

	const check = async () => {
		let values = getValues('userEmail')
		if (values.length > 0) {
			let { data } = await selSignUpEmailCheck(getValues('userEmail'))
			if (data == 1) {
				dispatch(signUpActions.setEmailCheckYn('y'))
				dispatch(toastActions.addToast({ msg: '사용 가능한 이메일입니다.' }))
			} else {
				dispatch(toastActions.addToast({ msg: '중복된 이메일입니다.' }))
			}
		} else {
			dispatch(toastActions.addToast({ msg: '닉네임을 입력해주세요' }))
		}
	}

	const onChange = () => {
		if (emailCheckYn === 'y') {
			dispatch(signUpActions.setEmailCheckYn('n'))
		}
	}

	return (
		<>
			<div className="col-span-4 sm:col-span-4">
				<label htmlFor="email" className="block text-sm font-medium text-gray-700">
					email
				</label>
				<BasicInput id={'userEmail'} autoComplete={'userEmail'} register={props.register} onChange={onChange}></BasicInput>
			</div>
			<BasicCheckBtn
				checkPromise={() => {
					check()
				}}
			></BasicCheckBtn>
		</>
	)
}

export default SignUpEmailInput
