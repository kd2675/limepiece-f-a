import React, { useEffect, useRef, useState } from 'react'
import { Editor } from '@toast-ui/react-editor'
import axios from '@api/index'
import { useFormContext } from 'react-hook-form'
import { checkFile, checkFiles } from '@utils/photoUtil'
import { useDispatch } from 'react-redux'
import { alertActions } from '@redux/reducers/alert'
import { imageUpload } from '@api/image'

const ToastUiReactEditor = () => {
	let dispatch = useDispatch()
	const editorRef = useRef<Editor>(null)
	const [editorRefContent, setEditorRefContent] = useState<string>()
	const { control, setValue, formState, getValues, watch } = useFormContext()

	const toolbarItems = [
		['heading', 'bold', 'italic', 'strike'],
		['image'], // <-- 이미지 추가 툴바
	]

	useEffect(() => {
		if (editorRef.current) {
			let instance = editorRef.current.getInstance()
			let html = instance.setHTML(getValues('postContent'), true)
			setEditorRefContent(getValues('postContent'))
		}
	}, [watch('postId')])

	const onChange = () => {
		if (editorRef.current) {
			let instance = editorRef.current.getInstance()
			let html = instance.getHTML()
			setEditorRefContent(html)
		}
	}

	useEffect(() => {
		setValue('postContent', editorRefContent)
	}, [editorRefContent])

	const uploadImage = async (blob: Blob) => {
		let formData = new FormData()
		let check = checkFile({ file: blob, allowFileType: ['image/jpeg', 'image/jpg', 'image/png'] })
		if (check.isError) {
			dispatch(alertActions.addAlert({ msg: check.msg }))
			return
		}

		formData.append('file', blob)
		formData.append('path', 'issue')

		let res = await imageUpload(formData)
		if (!res.data.success) {
			switch (res.data.code) {
				case '0':
					dispatch(alertActions.addAlert({ msg: '업로드 오류입니다.' }))
					return
			}
			dispatch(alertActions.addAlert({ msg: '업로드 오류입니다.' }))
			return
		}
		console.log(res.data)
		let values = getValues('postPicture')
		if (values) {
			setValue('postPicture', [...values, res.data.fileName])
		} else {
			setValue('postPicture', [res.data.fileName])
		}

		return res.data.pathUrl
	}
	return (
		<>
			<Editor
				ref={editorRef}
				initialEditType="wysiwyg"
				previewStyle={window.innerWidth > 1000 ? 'vertical' : 'tab'}
				height="430px"
				hideModeSwitch={true}
				useCommandShortcut={false}
				toolbarItems={toolbarItems}
				hooks={{
					addImageBlobHook: async (blob, callback) => {
						const uploadedImageURL = await uploadImage(blob)
						if (uploadedImageURL) {
							await callback(uploadedImageURL, 'image')
						}
					},
				}}
				onChange={onChange}
			/>
		</>
	)
}

export default ToastUiReactEditor
