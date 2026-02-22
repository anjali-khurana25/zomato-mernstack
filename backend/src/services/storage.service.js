const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file, fileName){

    if(!file){
        throw new Error("File missing");
    }

    const result = await imagekit.upload({
        file: file,
        fileName: fileName
    });

    return result;
}

module.exports = {
    uploadFile
};