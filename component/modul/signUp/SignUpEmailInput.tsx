import React, { useEffect, useState } from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import BasicCheckBtn from '@component/modul/common/BasicCheckBtn'
import BasicInput from '@component/modul/common/BasicInput'
import { selSignUpEmailCheck } from '@api/signUp'
import { UseFormReturn } from 'react-hook-form/dist/types'
import { SignUpRegisterSchemaType } from '@schema/signUp'
import { useDispatch } from 'react-redux'
import { signUpActions } from '@redux/reducers/signUp'
import {toastActions} from "@redux/reducers/toast";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpEmailInput = (props: PropsType) => {
	let dispatch = useDispatch()
	const { getValues } = useFormContext<SignUpRegisterSchemaType>()

	const check = async () => {
		let { data } = await selSignUpEmailCheck(getValues('userEmail'))
		if (data == 1) {
			dispatch(signUpActions.setEmailCheckYn('y'));
		} else {
			dispatch(toastActions.addToast({msg:'중복된 이메일입니다.'}))
		}
	}

	return (
		<>
			<div className="col-span-4 sm:col-span-4">
				<label htmlFor="email" className="block text-sm font-medium text-gray-700">
					email
				</label>
				<BasicInput id={'userEmail'} autoComplete={'userEmail'} register={props.register}></BasicInput>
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
