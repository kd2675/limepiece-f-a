import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import BasicInput from '@component/modul/common/BasicInput'
import {SignUpRegisterSchemaType} from "@schema/signUp";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpPwdCheckInput = (props: PropsType) => {
	return (
		<>
			<div className="col-span-6 sm:col-span-6">
				<label htmlFor="passwordCheck" className="block text-sm font-medium text-gray-700">
					pwdCheck
				</label>
				<BasicInput id={'pwdCheck'} autoComplete={'pwdCheck'} register={props.register}></BasicInput>
			</div>
		</>
	)
}

export default SignUpPwdCheckInput
