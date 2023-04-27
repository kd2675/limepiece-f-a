import React from 'react'
import { UseFormReturn } from 'react-hook-form/dist/types'
import { SubmitErrorHandler, SubmitHandler } from 'react-hook-form'

type PropsType = {
	methods: UseFormReturn<any>
	submitHandler: SubmitHandler<any>
	submitErrorHandler: SubmitErrorHandler<any>
	callBack?: () => void
}
const BasicInputBtn = (props: PropsType) => {
	return (
		<div>
			<button
				className="absolute right-3 top-8 flex"
				onClick={async () => {
					await props.methods.handleSubmit(props.submitHandler, props.submitErrorHandler)()
					if (props.callBack) {
						props.callBack()
					}
				}}
				disabled={props.methods.formState.isSubmitting}
			>
				<svg className="fill-blue-500" style={{ width: '28px', height: '28px' }} viewBox="0 0 24 18">
					<path d="M2,21L23,12L2,3V10L17,12L2,14V21Z"></path>
				</svg>
			</button>
		</div>
	)
}

export default BasicInputBtn
