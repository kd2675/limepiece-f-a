import axios from "@api/index";

export const imageUpload = async (formData: any) => {
    return await axios.post<ImageReturnType>('/api/image/auth/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            // 'Authorization': `Bearer ${getToken()}`,
        },
    });
}

export type ImageReturnType = {
    fileName: string
    pathUrl: string
}





