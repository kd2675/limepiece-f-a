import React from 'react'
import BasicInputErrorP from '@component/modul/common/BasicInputErrorP'
import { FormProvider, SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { SignUpRegisterSchema, SignUpRegisterSchemaType } from '@schema/signUp'
import { yupResolver } from '@hookform/resolvers/yup'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { LoginRegisterSchema, LoginRegisterSchemaType } from '@schema/login'

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	const methods = useForm<LoginRegisterSchemaType>({
		resolver: yupResolver(LoginRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
	})

	return (
		<>
			<div className="flex min-h-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-xs">
					<FormProvider {...methods}>
						<div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
							<div className="mb-2">
								<label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
									Username
								</label>
								<input
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-2 leading-tight focus:outline-none focus:shadow-outline"
									id="username"
									type="text"
									placeholder="email"
								/>
								<p className="text-red-500 text-xs italic">Please check your email.</p>
							</div>
							<div className="mb-6">
								<label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
									Password
								</label>
								<input
									className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-2 leading-tight focus:outline-none focus:shadow-outline"
									id="password"
									type="password"
									placeholder="******************"
								/>
							</div>
							<div className="flex items-center justify-between">
								<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button">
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
