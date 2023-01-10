import React, { useEffect, useState } from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import { SignUpRegisterSchemaType } from '@schema/signUp'
import BasicInputErrorP from '@component/modul/common/BasicInputErrorP'

type PropsType = {
	id: string
	type: string
	placeholder?: string
	autoComplete: string
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
	onChange?: () => void
	labelName?: string
}

const BasicInput = (props: PropsType) => {
	const { formState, clearErrors } = useFormContext<SignUpRegisterSchemaType>()
	let [formStateData, setFormStateData] = useState<'default' | 'focus' | 'error'>('default')

	useEffect(() => {
		if (formState?.errors[props.register.name]) {
			setFormStateData((prevState) => {
				if (prevState === 'focus') {
					return prevState
				} else {
					return 'error'
				}
			})
		}
	}, [formState])

	return (
		<>
			{props.labelName && (
				<label htmlFor={props.id} className="block text-gray-700 text-sm font-bold mb-2">
					{props.labelName}
				</label>
			)}

			<input
				id={props.id}
				type={props.type}
				placeholder={props.placeholder ? props.placeholder : ''}
				autoComplete={props.autoComplete}
				className={
					(formStateData == 'error' ? 'border-red-300 ' : 'border-gray-300 ') +
					'shadow appearance-none mt-1 block w-full text-gray-700 rounded-md  focus:outline-none focus:shadow-outline focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
				}
				{...props.register}
				onChange={async () => {
					if (formStateData == 'error') {
						await setFormStateData('default')
						clearErrors(props.register.name)
					}
					if (props.onChange) {
						props.onChange()
					}
				}}
				onFocus={async (e) => {
					await setFormStateData('focus')
					clearErrors(props.register.name)
				}}
				onBlur={async (e) => {
					await setFormStateData('default')
					await props.register.onBlur(e)
				}}
			/>
			{formState?.errors[props.register.name] ? <BasicInputErrorP type={props.type}></BasicInputErrorP> : <p className="text-red-500 text-xs italic invisible">test</p>}
		</>
	)
}

export default BasicInput
