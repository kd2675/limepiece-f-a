import React from 'react'
import BasicInput from '@component/modul/common/BasicInput'
import { UseFormRegisterReturn } from 'react-hook-form'
import { LoginRegisterSchemaType } from '@schema/login'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicSelect from '@component/modul/common/BasicSelect'

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostInsCateInput = (props: PropsType) => {
	return (
		<>
			<BasicSelect id={'postInsCate'} type={'select'} autoComplete={'off'} register={props.register}>
				<option value='' >-- 선택 --</option>
				<option value='1번'>1번</option>
				<option value='2번'>2번</option>
				<option value='3번'>3번</option>
			</BasicSelect>
		</>
	)
}

export default PostInsCateInput
