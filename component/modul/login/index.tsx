import React from 'react'
import BasicInputErrorP from '@component/modul/common/BasicInputErrorP'
import { FormProvider, SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { SignUpRegisterSchema, SignUpRegisterSchemaType } from '@schema/signUp'
import { yupResolver } from '@hookform/resolvers/yup'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { LoginRegisterSchema, LoginRegisterSchemaType } from '@schema/login'
import BasicInput from '@component/modul/common/BasicInput'
import { insSignUp } from '@api/signUp'
import { toastActions } from '@redux/reducers/toast'
import { loginV1 } from '@api/login'
import LoginEmailInput from "@component/modul/login/LoginEmailInput";
import LoginPwdInput from "@component/modul/login/LoginPwdInput";
import {authActions} from "@redux/reducers/auth";

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	const methods = useForm<LoginRegisterSchemaType>({
		resolver: yupResolver(LoginRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
	})

	const emailRegister = methods.register('userEmail')
	const pwdRegister = methods.register('userPwd')

	const submitHandler: SubmitHandler<LoginRegisterSchemaType> = async (data) => {
		// let res = await loginV1(data)
		dispatch(authActions.login(data))
		// console.log('res : ', res.data)
	}
	const submitErrorHandler: SubmitErrorHandler<LoginRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]
		console.log('submitData : ', data)

		dispatch(toastActions.addToast({ msg: value.message }))
	}

	return (
		<>
			<div className="flex min-h-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-xs">
					<FormProvider {...methods}>
						<div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
							<LoginEmailInput register={emailRegister}></LoginEmailInput>
							<LoginPwdInput register={pwdRegister}></LoginPwdInput>
							<div className="flex items-center justify-between">
								<button
									className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
									type="button"
									onClick={() => {
										methods.handleSubmit(submitHandler, submitErrorHandler)()
									}}
								>
									Sign In
								</button>
								<a className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="#">
									Forgot Password?
								</a>
							</div>
						</div>
					</FormProvider>
					<p className="text-center text-gray-500 text-xs">&copy;2020 Acme Corp. All rights reserved.</p>
				</div>
			</div>
		</>
	)
}

export default Index
