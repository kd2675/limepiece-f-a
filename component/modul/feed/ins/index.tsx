import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import BasicLayout from '@component/modul/common/layout/BasicLayout'
import { FormProvider, SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import FeedInsCateInput from '@component/modul/feed/ins/FeedInsCateInput'
import FeedInsTitleInput from '@component/modul/feed/ins/FeedInsTitleInput'
import FeedInsContentInput from '@component/modul/feed/ins/FeedInsContentInput'
import FeedInsShortInput from '@component/modul/feed/ins/FeedInsShortInput'
import { useInsFeedQuery } from '@query/feed/mutate'
import { FeedInsRegisterSchema, FeedInsRegisterSchemaType } from '@schema/feedIns'
import { yupResolver } from '@hookform/resolvers/yup'
import { alertActions } from '@redux/reducers/alert'

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()
	const insFeed = useInsFeedQuery()

	const methods = useForm<FeedInsRegisterSchemaType>({
		resolver: yupResolver(FeedInsRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
	})

	const categoryFeedRegister = methods.register('categoryFeed')
	const feedTitleRegister = methods.register('feedTitle')
	const feedContentRegister = methods.register('feedContent')
	const feedPictureRegister = methods.register('feedPicture')
	const feedShortRegister = methods.register('feedShort')

	const submitHandler: SubmitHandler<FeedInsRegisterSchemaType> = async (data) => {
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
		console.log('insData : ', data)

		await insFeed.mutate(data)
		// let res = await insFeed(data)
	}
	const submitErrorHandler: SubmitErrorHandler<FeedInsRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]
		console.log('submitData : ', data)

		dispatch(alertActions.addAlert({ msg: value.message, type: 'danger' }))
	}

	return (
		<>
			<BasicLayout>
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
								<FeedInsCateInput register={categoryFeedRegister}></FeedInsCateInput>
								<FeedInsTitleInput register={feedTitleRegister}></FeedInsTitleInput>
								<FeedInsContentInput register={feedContentRegister}></FeedInsContentInput>
								<FeedInsShortInput register={feedShortRegister}></FeedInsShortInput>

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
			</BasicLayout>
		</>
	)
}

export default Index
