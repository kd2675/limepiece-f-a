import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicSelect from '@component/modul/common/input/BasicSelect'
import BasicCheckBox from '@component/modul/common/input/BasicCheckBox'
import { useSelPostLikeCntQuery } from '@query/post'
import { useSelCategoryList } from '@query/category'

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostInsCateInput = (props: PropsType) => {
	const categoryList = useSelCategoryList()

	return (
		<>
			<div className={'flex'}>
				{categoryList.data &&
					categoryList.data.map((v, i, a) => {
						return <BasicCheckBox key={v.categoryId} id={v.categoryId} labelName={v.categoryContent} register={props.register}></BasicCheckBox>
					})}
			</div>
		</>
	)
}

export default PostInsCateInput
