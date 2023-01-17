import React, {useCallback, useRef} from 'react'
import PostInsContentInputBtn from '@component/modul/postIns/PostInsContentInputBtn'
import { checkFiles } from '@utils/photoUtil'
import { uploadPhotoServer } from '@api/photo'
import axios from "@api/index";

const PostInsContentInputPhoto = () => {

	const inputRef = useRef<HTMLInputElement | null>(null);

	const onUploadImage = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		if (!e.target.files) {
			return;
		}
		const formData = new FormData();
		formData.append('file', e.target.files[0]);

		axios({
			url: '/api/photo/upload',
			method: 'POST',
			data: formData,
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		})
			.then(response => {
				console.log(response.data);
			})
			.catch(error => {
				console.error(error);
			});
	}, []);


	const onUploadImageButtonClick = useCallback(() => {
		if (!inputRef.current) {
			return;
		}
		inputRef.current.click();
	}, []);

	return (
		<>
			<input type="file" accept="image/*" ref={inputRef} onChange={onUploadImage} />
			{/*<div onClick={selectPhotos}>*/}
			{/*	<PostInsContentInputBtn d={'M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z'}></PostInsContentInputBtn>*/}
			{/*</div>*/}
		</>
	)
}

export default PostInsContentInputPhoto
