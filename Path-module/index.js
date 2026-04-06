const { log } = require("console");
const path = require("path");

let newPath = __dirname;

let customPath = "/storage/auth/file.txt";
//get file name
console.log(path.basename(customPath));

//get extension
console.log(path.extname(customPath));

//get directory name
console.log(path.dirname(customPath));

//isAbsolute
console.log(path.isAbsolute(customPath));

//resolve
console.log(path.resolve("file.txt"));
//return absolute path where it located file.txt

//return obj with full info
console.log(path.parse(customPath));

//now we can format it
console.log(
  path.format({
    root: "/",
    dir: "/storage/auth",
    base: "file.txt",
    ext: ".txt",
    name: "file",
  }),
);

let messyurl = "/storage/auth/face/.//id.txt";
//messy path for use normalize
console.log(path.normalize(messyurl));

//join meth mean connect folder forlder with base diff os
//get curr directory/folder
console.log(__dirname)
//get current file name 
console.log(__filename)

//join() metho
console.log(path.join(__dirname,"myfolder","myfile"))