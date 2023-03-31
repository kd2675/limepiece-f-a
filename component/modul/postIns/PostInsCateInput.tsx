import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicSelect from '@component/modul/common/BasicSelect'
import BasicCheckBox from "@component/modul/common/BasicCheckBox";

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostInsCateInput = (props: PropsType) => {
	return (
		<>
			<BasicCheckBox id={'postInsCate'} type={'checkBox'} autoComplete={'off'} register={props.register}></BasicCheckBox>
		</>
	)
}

export default PostInsCateInput
