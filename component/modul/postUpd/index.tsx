import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import BasicLayout from '@component/modul/common/BasicLayout'
import { useUpdPostQuery } from '@query/main/mutate'
import { FormProvider, SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { PostUpdRegisterSchema, PostUpdRegisterSchemaType } from '@schema/postUpd'
import { yupResolver } from '@hookform/resolvers/yup'
import { usePostDetailQuery } from '@query/detail'
import { alertActions } from '@redux/reducers/alert'
import PostUpdCateInput from '@component/modul/postUpd/PostUpdCateInput'
import PostUpdTitleInput from '@component/modul/postUpd/PostUpdTitleInput'
import PostUpdContentInput from '@component/modul/postUpd/PostUpdContentInput'
import PostUpdShortInput from '@component/modul/postUpd/PostUpdShortInput'

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	const updPost = useUpdPostQuery()

	const methods = useForm<PostUpdRegisterSchemaType>({
		resolver: yupResolver(PostUpdRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
		defaultValues: { postPicture: [] },
	})

	const categoryPostIdRegister = methods.register('categoryPostId')
	const postTitleRegister = methods.register('postTitle')
	const postContentRegister = methods.register('postContent')
	const postShortRegister = methods.register('postShort')
	const postPictureRegister = methods.register('postPicture')

	const { data } = usePostDetailQuery(Number(router.query['postId']))

	const submitHandler: SubmitHandler<PostUpdRegisterSchemaType> = async (data) => {
		const map = new Map()

		if (data.postPicture) {
			data.postPicture.map((v, i, a) => {
				let indexOf = data.postContent.indexOf(v)
				if (indexOf !== -1) {
					map.set(indexOf, v)
				}
			})
			let array = Array.from(map)
			let result = new Map(array.sort((a, b) => a[0] - b[0]))
			data.postPicture = Array.from(result.values())
		}

		await updPost.mutate(data)
	}
	const submitErrorHandler: SubmitErrorHandler<PostUpdRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]

		dispatch(alertActions.addAlert({ msg: value.message, type: 'danger' }))
	}

	useEffect(() => {
		if (data) {
			methods.setValue('postId', Number(router.query['postId']))
			methods.setValue('categoryPostId', data.categoryPostEntity.categoryPostId)
			methods.setValue('postTitle', data.postTitle)
			methods.setValue('postContent', data.postContent)
			methods.setValue('postShort', data.postShort)
			// methods.setValue('postPicture', Array.from(data.postPictureEntityList))
			data.postPictureEntityList.map((s, i, a) => {
				let values = methods.getValues('postPicture')
				if (values) {
					methods.setValue('postPicture', [...values, s.postPictureContent])
				} else {
					methods.setValue('postPicture', [s.postPictureContent])
				}
			})
			// methods.setValue('postPicture', [...data.postPictureEntityList]);
		}
	}, [data])

	return (
		<>
			<BasicLayout>
				{data ? (
					<div className="w-full h-full min-h-screen bg-gray-50 overflow-y-auto xl:mx-96 lg:ml-96 lg:mr-0 mt-2 md:px-20 pt-12">
						<FormProvider {...methods}>
							<div className="rounded-md px-6 py-10 max-w-2xl mx-auto">
								<div className={'flex'}>
									<div className="flex-1 justify-start p-2">
										<button
											type="button"
											className="btn-close box-content w-4 h-4 ml-2 text-black border-none rounded-none opacity-50 focus:shadow-none focus:outline-none focus:opacity-100 hover:text-black hover:opacity-75 hover:no-underline"
											data-mdb-dismiss="toast"
											aria-label="Close"
											onClick={() => {
												router.back()
											}}
										></button>
									</div>
									<h1 className="justify-center text-center text-2xl font-bold text-gray-500 mb-4">ADD POST</h1>
									<div className={'flex-1 justify-end'}></div>
								</div>

								<div className="space-y">
									<PostUpdCateInput register={categoryPostIdRegister}></PostUpdCateInput>
									<PostUpdTitleInput register={postTitleRegister}></PostUpdTitleInput>
									<PostUpdContentInput register={postContentRegister}></PostUpdContentInput>
									<PostUpdShortInput register={postShortRegister}></PostUpdShortInput>

									<button
										type="button"
										className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900 hover:bg-blue-800"
										onClick={() => {
											methods.handleSubmit(submitHandler, submitErrorHandler)()
										}}
										disabled={methods.formState.isSubmitting}
									>
										Publish post
									</button>
								</div>
							</div>
						</FormProvider>
					</div>
				) : null}
			</BasicLayout>
		</>
	)
}

export default Index
