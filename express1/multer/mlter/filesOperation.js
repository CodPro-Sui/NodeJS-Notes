import multer from "multer";


const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, "./uploads")
    },
    filename(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
});
/*
const fileFilter = (req,file,cb) =>{
    if(file.mimetype === "image/jpg" ||
         file.mimetype === "image/jpeg" ||
        file.mimetype === "image/png"){
            cb(null,true)
        }else{
            cb(new Error("Only png, jpg or jpeg allowed!"))
        }
};
*/

const fileFilter = (req,file,cb) =>{
  if(file.fieldname == "avatar"){
    if(file.mimetype === "image/png" || file.mimetype === "image/jpeg" || file.mimetype === "image/jpg"){
            cb(null,true)
        }else{
            cb(new Error("Only png,jpg or jpeg allowed!"))
        }
    }else if(file.fieldname == "resume"){
    if(file.mimetype === "application/pdf"){
            cb(null,true)
        }else{
            cb(new Error("Only pdf allowed!"))
        }
}else{
cb(new Error("please upload valid docs"));
}
};

const uploadFile = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024
    }
});

export default uploadFile;
