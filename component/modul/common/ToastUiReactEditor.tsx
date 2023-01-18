import React, { useEffect, useRef } from 'react'
import { Editor } from '@toast-ui/react-editor'
import axios from "@api/index";

const ToastUiReactEditor = () => {
    const editorRef = useRef<any>(null)

    const toolbarItems = [
        ['heading', 'bold', 'italic', 'strike'],
        ['image'], // <-- 이미지 추가 툴바
    ]

    const uploadImage = async (blob:Blob) => {
        let formData = new FormData();
        formData.append('file', blob);
        formData.append('path', 'issue')

        return await axios(`/api/photo/upload`, {
            method: 'POST',
            data: formData,
            headers : {
                'Content-Type' : 'multipart/form-data',
                // 'Authorization': `Bearer ${getToken()}`,
            }
        }).then((response) => response.data);
    };
    return (
        <>
            <Editor
                ref={editorRef}
                initialEditType="wysiwyg"
                initialValue="hello react editor world!"
                previewStyle={window.innerWidth > 1000 ? 'vertical' : 'tab'}
                height="600px"
                hideModeSwitch={true}
                useCommandShortcut={false}
                toolbarItems={toolbarItems}
                hooks={{
                    addImageBlobHook: async (blob, callback) => {
                        const uploadedImageURL = await uploadImage(blob);
                        callback(uploadedImageURL, 'alt text')
                        return false;
                    }
                }}
            />
        </>
    )
}

export default ToastUiReactEditor
