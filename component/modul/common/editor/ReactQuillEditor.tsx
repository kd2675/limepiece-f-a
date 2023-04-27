import React, { useMemo, useRef, useState } from 'react'
import ReactQuill from 'react-quill'
import { RangeStatic } from 'quill'
import { ImageDrop } from 'quill-image-drop-module'
import 'react-quill/dist/quill.snow.css'
import ReactQuillEditorToolbar from '@component/modul/common/editor/ReactQuillEditorToolbar'
import { AxiosPromise } from 'axios'
import { checkFile } from '@utils/photoUtil'
import { alertActions } from '@redux/reducers/alert'
import { imageUpload } from '@api/image'
import { useDispatch } from 'react-redux'

const ReactQuillEditor = () => {
	let dispatch = useDispatch()

	const quillRef = useRef<ReactQuill>(null)
	const [text, setText] = useState<any>('')

	const imageHandler = () => {
		console.log('에디터에서 이미지 버튼을 클릭하면 이 핸들러가 시작됩니다!')

		// 1. 이미지를 저장할 input type=file DOM을 만든다.
		const input = document.createElement('input')
		// 속성 써주기
		input.setAttribute('type', 'file')
		input.setAttribute('multiple', 'multiple')
		input.setAttribute('accept', 'image/*')
		input.click() // 에디터 이미지버튼을 클릭하면 이 input이 클릭된다.
		// input이 클릭되면 파일 선택창이 나타난다.

		// input에 변화가 생긴다면 = 이미지를 선택
		input.addEventListener('change', async (e) => {
			let promiseWait = []

			if (input.files) {
				const files = Array.from(input.files)

				for (let i = 0; i < input.files.length; i++) {
					promiseWait.push(uploadImage(files[i]))
				}
				await Promise.all(promiseWait)
					.then((res) => {
						console.log(res)
						res.map((v, i, a) => {
							if (quillRef.current) {
								const editor = quillRef.current.getEditor() // 에디터 객체 가져오기
								const range = (quillRef.current.getEditor().getSelection() as RangeStatic).index
								if (range) {
									editor.insertEmbed(range, 'image', v)
									editor.setSelection(range + 1, range)
								}
							}
						})
					})
					.catch((err) => {
						console.log(err)
						dispatch(alertActions.addAlert({ msg: err, type: 'danger' }))
					})

				try {
					// const result = await axios.post('http://localhost:4050/img', formData);
					// console.log('성공 시, 백엔드가 보내주는 데이터', result.data.url);
					// const IMG_URL = result.data.url;
					// // 이 URL을 img 태그의 src에 넣은 요소를 현재 에디터의 커서에 넣어주면 에디터 내에서 이미지가 나타난다
					// // src가 base64가 아닌 짧은 URL이기 때문에 데이터베이스에 에디터의 전체 글 내용을 저장할 수있게된다
					// // 이미지는 꼭 로컬 백엔드 uploads 폴더가 아닌 다른 곳에 저장해 URL로 사용하면된다.
					//
					// // 이미지 태그를 에디터에 써주기 - 여러 방법이 있다.
					// // 1. 에디터 root의 innerHTML을 수정해주기
					// // editor의 root는 에디터 컨텐츠들이 담겨있다. 거기에 img태그를 추가해준다.
					// // 이미지를 업로드하면 -> 멀터에서 이미지 경로 URL을 받아와 -> 이미지 요소로 만들어 에디터 안에 넣어준다.
					//
				} catch (error) {
					console.log('실패했어요ㅠ')
				}
			}
		})
	}

	const uploadImage = async (blob: Blob) => {
		return new Promise(async (resolve, reject) => {
			let formData = new FormData()
			let check = checkFile({ file: blob, allowFileType: ['image/jpeg', 'image/jpg', 'image/png'] })
			if (check.isError) {
				dispatch(alertActions.addAlert({ msg: check.msg }))
				return reject(check.msg)
			}

			formData.append('file', blob)
			formData.append('path', 'issue')

			let res = await imageUpload(formData)

			if (res.data.pathUrl !== '') {
				return resolve(res.data.pathUrl)
			}
		})
	}

	ReactQuill.Quill.register('modules/imageDrop', ImageDrop)
	const formats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'list', 'bullet', 'align', 'color', 'background', 'image']
	const modules = useMemo(() => {
		return {
			toolbar: {
				container: '#toolbar',
				handlers: {
					// 이미지 처리는 우리가 직접 imageHandler라는 함수로 처리할 것이다.
					image: imageHandler,
				},
			},
			ImageDrop: true,
		}
	}, [])

	const handleText = (value: any) => {
		setText(value)
	}

	return (
		<>
			<div className="text-editor">
				<ReactQuillEditorToolbar />
				<ReactQuill ref={quillRef} modules={modules} formats={formats} value={text} onChange={setText} />
			</div>
		</>
	)
}

export default ReactQuillEditor
