import React from 'react'
import BasicDynamicEditor from '@component/modul/common/editor/BasicDynamicEditor'
import { UseFormRegisterReturn } from 'react-hook-form'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicTextarea from '@component/modul/common/input/BasicTextarea'

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostUpdShortInput = (props: PropsType) => {
	return (
		<>
			<div className="mx-auto max-w-2xl">
				<div className="mb-4 w-full rounded-lg border border-gray-200 bg-white bg-gray-50 dark:border-gray-600 dark:bg-gray-700">
					<BasicTextarea id={'postShort'} type={'textArea'} placeholder={'한줄요약을 입력해주세요'} rows={4} autoComplete={'false'} register={props.register}></BasicTextarea>
				</div>
			</div>
		</>
	)
}

export default PostUpdShortInput
