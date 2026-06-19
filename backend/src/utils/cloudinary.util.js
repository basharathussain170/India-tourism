import cloudinary from "../config/cloudinary.config.js";

export const uploadImage = async (dataUrl) => {
  console.log("inside the uploadimage")
  if (!dataUrl) return null;
  const result =await cloudinary.uploader.upload(dataUrl, {
    folder: "IndiaTourism",
    resource_type: "images",
  });
  console.log("result is",result)
  return result;
};


export const getDataURL = (bufferValue, mimetype) => {
  console.log("inside dataurl")
  const b64 = bufferValue.toString("base64");
  return `data:${mimetype};base64,${b64}`;
};