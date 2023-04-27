import React from 'react'
import BasicInput from '@component/modul/common/input/BasicInput'
import { UseFormRegisterReturn } from 'react-hook-form'
import { LoginRegisterSchemaType } from '@schema/login'
import { PostInsRegisterSchemaType } from '@schema/postIns'

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostUpdTitleInput = (props: PropsType) => {
	return (
		<>
			<BasicInput id={'title'} type={'text'} autoComplete={'title'} placeholder={'title'} register={props.register}></BasicInput>
		</>
	)
}

export default PostUpdTitleInput
