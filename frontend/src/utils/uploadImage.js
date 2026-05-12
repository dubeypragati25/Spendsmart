import { configs } from "@eslint/js";
import { API_PATHS } from "./apiPaths"; 
import axiosInstance from "./axiosinstance";

const uploadImage = async(imageFile) => {
    const formData = new FormData();
    // append img file to form data
    formData.append('image',imageFile);
    try{
        const response = await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE,formData,{
            headers:{
                'Content-Type':'multipart/form-data',
            },
        });
        return response.data;
    }
    catch(err){
        console.err('Error uploading the image',err);
        throw err;
    }
};
export default uploadImage;