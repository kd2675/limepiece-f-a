import axios, {axiosFile} from "@api/index";

export const imageUpload = async (formData: any) => {
    return await axiosFile.post<ImageReturnType>('/file/image/upload', formData, {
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





