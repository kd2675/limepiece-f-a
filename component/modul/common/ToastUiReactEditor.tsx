import React, { useEffect, useRef, useState } from 'react'
import { Editor } from '@toast-ui/react-editor'
import axios from '@api/index'
import { useFormContext } from 'react-hook-form'

const ToastUiReactEditor = () => {
	const editorRef = useRef<Editor>(null)
	const [editorRefContent, setEditorRefContent] = useState<string>()
	const { control, setValue, formState, getValues } = useFormContext()

	const toolbarItems = [
		['heading', 'bold', 'italic', 'strike'],
		['image'], // <-- 이미지 추가 툴바
	]

    const onChange = () => {
        if (editorRef.current) {
            let instance = editorRef.current.getInstance()
            let html = instance.getHTML();
            setEditorRefContent(html);
            console.log(instance.getHTML())
        }
    }

    useEffect(()=>{
        setValue('postContent', editorRefContent);
    }, [editorRefContent])

	const uploadImage = async (blob: Blob) => {
		let formData = new FormData()
		formData.append('file', blob)
		formData.append('path', 'issue')

		let res = await axios.post('/api/photo/upload', formData, {
			headers: {
				'Content-Type': 'multipart/form-data',
				// 'Authorization': `Bearer ${getToken()}`,
			},
		})
        setValue('postPicture', [res.data])

		return res.data
    }
	return (
		<>
			<Editor
				ref={editorRef}
				initialEditType="wysiwyg"
				previewStyle={window.innerWidth > 1000 ? 'vertical' : 'tab'}
				height="600px"
				hideModeSwitch={true}
				useCommandShortcut={false}
				toolbarItems={toolbarItems}
				hooks={{
					addImageBlobHook: async (blob, callback) => {
						const uploadedImageURL = await uploadImage(blob)
						await callback(uploadedImageURL, 'image')
					},
				}}
				onChange={onChange}
			/>
		</>
	)
}

export default ToastUiReactEditor
