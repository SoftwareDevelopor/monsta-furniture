
import imageCompression from 'browser-image-compression'
export const config = async (file) => {
    const options = {
        maxSizeMB: 0.1, // Target: approximately 100 KB
        maxWidthOrHeight: 1200,
        useWebWorker: true,
        initialQuality: 0.7,
    }
    try {
        if(file.size < (100 * 1024)){
            const compressfile=await imageCompression(file,options)
            return compressfile
        }
    } catch (error) {
        console.log(error)
        throw error
    }
}
