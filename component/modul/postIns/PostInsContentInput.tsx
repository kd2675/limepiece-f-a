import React from 'react'
import BasicInput from '@component/modul/common/BasicInput'
import { UseFormRegisterReturn } from 'react-hook-form'
import { LoginRegisterSchemaType } from '@schema/login'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import PostInsContentInputBtn from '@component/modul/postIns/PostInsContentInputBtn'
import BasicTextarea from "@component/modul/common/BasicTextarea";
import usePhotoInput from "@hooks/usePhotoInput";
import PostInsContentInputPhoto from "@component/modul/postIns/PostInsContentInputPhoto";

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostInsTitleInput = (props: PropsType) => {


	return (
		<>
			<div className="max-w-2xl mx-auto">
				<div className="mb-4 w-full bg-gray-50 rounded-lg border border-gray-200 dark:bg-gray-700 dark:border-gray-600">
					<div className="flex justify-between items-center py-2 px-3 border-b dark:border-gray-600">
						<div className="flex flex-wrap items-center divide-gray-200 sm:divide-x dark:divide-gray-600">
							<div className="flex items-center space-x-1 sm:pr-4">
								<PostInsContentInputBtn d={'M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z'}></PostInsContentInputBtn>
								{/*<PostInsContentBtn d={'M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z'}></PostInsContentBtn>*/}
								<PostInsContentInputPhoto></PostInsContentInputPhoto>
								<PostInsContentInputBtn
									d={
										'M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z'
									}
								></PostInsContentInputBtn>
								<PostInsContentInputBtn
									d={
										'M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z'
									}
								></PostInsContentInputBtn>
							</div>
							<div className="flex flex-wrap items-center space-x-1 sm:pl-4">
								<PostInsContentInputBtn
									d={
										'M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z'
									}
								></PostInsContentInputBtn>
								<PostInsContentInputBtn
									d={
										'M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z'
									}
								></PostInsContentInputBtn>
							</div>
						</div>

						<div
							id="tooltip-fullscreen"
							role="tooltip"
							className="inline-block absolute invisible z-10 py-2 px-3 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-sm opacity-0 transition-opacity duration-300 tooltip dark:bg-gray-700"
						>
							Show full screen
							<div className="tooltip-arrow" data-popper-arrow></div>
						</div>
					</div>
					<div className="py-2 px-4 bg-white rounded-b-lg dark:bg-gray-800">
						<label htmlFor="editor" className="sr-only">
							Publish post
						</label>
						<BasicTextarea id={'postInsContent'} type={'textarea'} rows={16} placeholder={'내용'} autoComplete={'off'} register={props.register}></BasicTextarea>
						
					</div>
				</div>
			</div>
		</>
	)
}

export default PostInsTitleInput
