import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import BasicLayout from '@component/modul/common/layout/BasicLayout'
import { useUpdFeedQuery } from '@query/feed/mutate'
import { FormProvider, SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { FeedUpdRegisterSchema, FeedUpdRegisterSchemaType } from '@schema/feedUpd'
import { yupResolver } from '@hookform/resolvers/yup'
import { useFeedDetailQuery } from '@query/detail'
import { alertActions } from '@redux/reducers/alert'
import FeedUpdCateInput from '@component/modul/feed/upd/FeedUpdCateInput'
import FeedUpdTitleInput from '@component/modul/feed/upd/FeedUpdTitleInput'
import FeedUpdContentInput from '@component/modul/feed/upd/FeedUpdContentInput'
import FeedUpdShortInput from '@component/modul/feed/upd/FeedUpdShortInput'

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	const updFeed = useUpdFeedQuery()

	const methods = useForm<FeedUpdRegisterSchemaType>({
		resolver: yupResolver(FeedUpdRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
		defaultValues: { feedPicture: [] },
	})

	const categoryFeedRegister = methods.register('categoryFeed')
	const feedTitleRegister = methods.register('feedTitle')
	const feedContentRegister = methods.register('feedContent')
	const feedShortRegister = methods.register('feedShort')
	const feedPictureRegister = methods.register('feedPicture')

	const { data } = useFeedDetailQuery(Number(router.query['feedId']))

	const submitHandler: SubmitHandler<FeedUpdRegisterSchemaType> = async (data) => {
		const map = new Map()

		if (data.feedPicture) {
			data.feedPicture.map((v, i, a) => {
				let indexOf = data.feedContent.indexOf(v)
				if (indexOf !== -1) {
					map.set(indexOf, v)
				}
			})
			let array = Array.from(map)
			let result = new Map(array.sort((a, b) => a[0] - b[0]))
			data.feedPicture = Array.from(result.values())
		}

		await updFeed.mutate(data)
	}
	const submitErrorHandler: SubmitErrorHandler<FeedUpdRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]

		dispatch(alertActions.addAlert({ msg: value.message, type: 'danger' }))
	}

	useEffect(() => {
		if (data) {
			methods.setValue('feedId', Number(router.query['feedId']))
			methods.setValue('categoryFeed', data.categoryFeedDTOList)
			methods.setValue('feedTitle', data.feedTitle)
			methods.setValue('feedContent', data.feedContent)
			methods.setValue('feedShort', data.feedShort)
			// methods.setValue('feedPicture', Array.from(data.feedPictureEntityList))
			data.feedPictureDTOList.map((s, i, a) => {
				let values = methods.getValues('feedPicture')
				if (values) {
					methods.setValue('feedPicture', [...values, s])
				} else {
					methods.setValue('feedPicture', [s])
				}
			})
			// methods.setValue('feedPicture', [...data.feedPictureEntityList]);
		}
	}, [data])

	return (
		<>
			<BasicLayout>
				{data ? (
					<div className="mt-2 h-full min-h-screen w-full overflow-y-auto bg-gray-50 pt-12 md:px-20 lg:ml-96 lg:mr-0 xl:mx-96">
						<FormProvider {...methods}>
							<div className="mx-auto max-w-2xl rounded-md px-6 py-10">
								<div className={'flex'}>
									<div className="flex-1 justify-start p-2">
										<button
											type="button"
											className="btn-close ml-2 box-content h-4 w-4 rounded-none border-none text-black opacity-50 hover:text-black hover:no-underline hover:opacity-75 focus:opacity-100 focus:shadow-none focus:outline-none"
											data-mdb-dismiss="toast"
											aria-label="Close"
											onClick={() => {
												router.back()
											}}
										></button>
									</div>
									<h1 className="mb-4 justify-center text-center text-2xl font-bold text-gray-500">ADD POST</h1>
									<div className={'flex-1 justify-end'}></div>
								</div>

								<div className="space-y">
									<FeedUpdCateInput register={categoryFeedRegister}></FeedUpdCateInput>
									<FeedUpdTitleInput register={feedTitleRegister}></FeedUpdTitleInput>
									<FeedUpdContentInput register={feedContentRegister}></FeedUpdContentInput>
									<FeedUpdShortInput register={feedShortRegister}></FeedUpdShortInput>

									<button
										type="button"
										className="inline-flex items-center rounded-lg bg-blue-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900"
										onClick={() => {
											methods.handleSubmit(submitHandler, submitErrorHandler)()
										}}
										disabled={methods.formState.isSubmitting}
									>
										Publish feed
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
