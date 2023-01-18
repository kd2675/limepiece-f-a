import React from 'react'
import BasicInput from '@component/modul/common/BasicInput'
import { UseFormRegisterReturn } from 'react-hook-form'
import { LoginRegisterSchemaType } from '@schema/login'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicIconBtn from '@component/modul/common/BasicIconBtn'
import BasicTextarea from '@component/modul/common/BasicTextarea'
import PostInsContentInputPhoto from '@component/modul/postIns/PostInsContentInputPhoto'
import { Editor } from '@toast-ui/react-editor'
import ToastUiReactEditor from '@component/modul/common/ToastUiReactEditor'
import BasicDynamicEditor from '@component/modul/common/BasicDynamicEditor'

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostInsTitleInput = (props: PropsType) => {
	return (
		<>
			<div className="max-w-2xl mx-auto">
				<div className="mb-4 w-full bg-gray-50 rounded-lg border border-gray-200 dark:bg-gray-700 dark:border-gray-600">
					<BasicDynamicEditor></BasicDynamicEditor>
				</div>
			</div>
		</>
	)
}

export default PostInsTitleInput
