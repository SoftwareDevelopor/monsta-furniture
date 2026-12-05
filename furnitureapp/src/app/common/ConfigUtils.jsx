import imageCompression from "browser-image-compression";

export const webConfig = async (file) => {
    const options = {
        maxSizeMB: 0.1, // Target: approximately 100 KB
        maxWidthOrHeight: 1200,
        useWebWorker: true,
        initialQuality: 0.7,
    }
    const compressedfile = await imageCompression(file, options)
    return compressedfile
}