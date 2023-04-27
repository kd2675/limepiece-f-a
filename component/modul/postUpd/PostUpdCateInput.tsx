import React from 'react'
import BasicInput from '@component/modul/common/input/BasicInput'
import { UseFormRegisterReturn } from 'react-hook-form'
import { LoginRegisterSchemaType } from '@schema/login'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicSelect from '@component/modul/common/input/BasicSelect'

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostUpdCateInput = (props: PropsType) => {
	return (
		<>
			<BasicSelect id={'postInsCate'} type={'select'} autoComplete={'off'} register={props.register}>
				<option value="">-- 게시판 카테고리 선택 --</option>
				<option value={1}>1번</option>
				<option value={2}>2번</option>
				<option value={3}>3번</option>
			</BasicSelect>
		</>
	)
}

export default PostUpdCateInput
