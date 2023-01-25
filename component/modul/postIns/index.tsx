import React from 'react'
import BasicInput from "@component/modul/common/BasicInput";
import {useDispatch} from "react-redux";
import {useRouter} from "next/router";
import {FormProvider, SubmitErrorHandler, SubmitHandler, useForm} from "react-hook-form";
import {LoginRegisterSchema, LoginRegisterSchemaType} from "@schema/login";
import {yupResolver} from "@hookform/resolvers/yup";
import {LoginV1} from "@api/login";
import {toastActions} from "@redux/reducers/toast";
import {PostInsRegisterSchema, PostInsRegisterSchemaType} from "@schema/postIns";
import PostInsTitleInput from "@component/modul/postIns/PostInsTitleInput";
import PostInsCateInput from "@component/modul/postIns/PostInsCateInput";
import PostInsContentInput from "@component/modul/postIns/PostInsContentInput";
import {insPost} from "@api/main";

const Index = () => {

    let dispatch = useDispatch()
    let router = useRouter()

    const methods = useForm<PostInsRegisterSchemaType>({
        resolver: yupResolver(PostInsRegisterSchema),
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    })

    const postCategoryIdRegister = methods.register('postCategoryId')
    const postTitleRegister = methods.register('postTitle')
    const postContentRegister = methods.register('postContent')
    const postPictureRegister = methods.register('postPicture')

    const submitHandler: SubmitHandler<PostInsRegisterSchemaType> = async (data) => {
        const map = new Map();

        if (data.postPicture) {
            data.postPicture.map((v, i, a)=>{
                let indexOf = data.postContent.indexOf(v);
                if (indexOf !== -1) {
                    if (data.postPicture) {
                        map.set(indexOf, v);
                    }
                }
            });
            let array = Array.from(map);
            let result = new Map(array.sort((a, b)=>a[0] - b[0]));
            data.postPicture = Array.from(result.values());
        }
        console.log('insData : ', data);
        let res = await insPost(data)

        console.log('res : ', res.data)
    }
    const submitErrorHandler: SubmitErrorHandler<PostInsRegisterSchemaType> = (data) => {
        let value = Object.values(data)[0]
        console.log('submitData : ', data)

        dispatch(toastActions.addToast({ msg: value.message }))
    }


    return (
		<>
            <FormProvider {...methods}>
				<div className="bg-gray-50 min-h-screen md:px-20 pt-6 py-6">
					<div className="rounded-md px-6 py-10 max-w-2xl mx-auto">
						<h1 className="text-center text-2xl font-bold text-gray-500 mb-10">ADD POST</h1>
						<div className="space-y-4">
							<PostInsCateInput register={postCategoryIdRegister}></PostInsCateInput>
                            <PostInsTitleInput register={postTitleRegister}></PostInsTitleInput>
                            <PostInsContentInput register={postContentRegister}></PostInsContentInput>

							<button
								type="button"
								className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900 hover:bg-blue-800"
                                onClick={() => {
                                    methods.handleSubmit(submitHandler, submitErrorHandler)()
                                }}
                            >
								Publish post
							</button>
						</div>
					</div>
				</div>
            </FormProvider>
		</>
	)
}

export default Index
