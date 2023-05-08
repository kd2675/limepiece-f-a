import React from 'react'
import BasicInput from '@component/modul/common/input/BasicInput'
import { UseFormRegisterReturn } from 'react-hook-form'
import { FeedInsRegisterSchemaType } from '@schema/feedIns'

type PropsType = {
	register: UseFormRegisterReturn<keyof FeedInsRegisterSchemaType>
}

const FeedInsTitleInput = (props: PropsType) => {
	return (
		<>
			<BasicInput id={'title'} type={'text'} autoComplete={'title'} placeholder={'title'} register={props.register}></BasicInput>
		</>
	)
}

export default FeedInsTitleInput
