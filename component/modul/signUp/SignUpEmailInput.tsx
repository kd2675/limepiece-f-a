import React, { useEffect, useState } from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import BasicCheckBtn from '@component/modul/common/BasicCheckBtn'
import BasicInput from '@component/modul/common/BasicInput'
import { selSignUpEmailCheck } from '@api/auth'
import { UseFormReturn } from 'react-hook-form/dist/types'
import { SignUpRegisterSchemaType } from '@schema/signUp'
import { useDispatch, useSelector } from 'react-redux'
import { signUpActions } from '@redux/reducers/signUp'
import { toastActions } from '@redux/reducers/toast'
import { RootState } from '@redux/store/store'

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpEmailInput = (props: PropsType) => {
	let dispatch = useDispatch()

	let emailCheckYn = useSelector((state: RootState) => state.signUp.emailCheckYn)
	const { getValues } = useFormContext<SignUpRegisterSchemaType>()

	const check = async () => {
		let values = getValues('userEmail')
		if (values.length > 0) {
			let res = await selSignUpEmailCheck(getValues('userEmail'))
			console.log(res);
			if (res.data == 1) {
				dispatch(signUpActions.setEmailCheckYn('y'))
				dispatch(toastActions.addToast({ msg: '사용 가능한 이메일입니다.', type:'info' }))
			} else {
				dispatch(toastActions.addToast({ msg: '중복된 이메일입니다.', type:'danger' }))
			}
		} else {
			dispatch(toastActions.addToast({ msg: '이메일을 입력해주세요', type:'danger' }))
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
				<BasicInput id={'userEmail'} type={'text'} labelName={'이메일'} placeholder={'email'} autoComplete={'email'} register={props.register} onChange={onChange}></BasicInput>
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
