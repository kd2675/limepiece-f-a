import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import { FeedInsRegisterSchemaType } from '@schema/feedIns'
import BasicDynamicEditor from '@component/modul/common/editor/BasicDynamicEditor'

type PropsType = {
	register: UseFormRegisterReturn<keyof FeedInsRegisterSchemaType>
}

const FeedContentInput = (props: PropsType) => {
	return (
		<>
			<div className="mx-auto max-w-2xl">
				<div className="mb-4 w-full rounded-lg border border-gray-200 bg-white bg-gray-50 dark:border-gray-600 dark:bg-gray-700">
					<BasicDynamicEditor register={props.register}></BasicDynamicEditor>
				</div>
			</div>
		</>
	)
}

export default FeedContentInput
