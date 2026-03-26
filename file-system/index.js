//const fs = require("node:fs"); commonJs
//import * as fs from "node:fs" module
import * as f from "node:fs/promises";
import * as fs from "node:fs";

/*
//writeFileSync done
const data = "I am store data into data.txt file";
fs.writeFileSync("data/dataSync.txt",data);
console.log("created!");

//writeFileSync done
const returnData = fs.readFileSync("data/dataSync.txt","utf-8");
console.log(returnData);


//writeFile async
fs.writeFile("data/dataAsync.txt","Async data store into the file",(err)=>{
    if(err) throw err.message;
    console.log("done!")
});

//readFile async 
fs.readFile("data/dataAsync.txt","utf-8",(err,data) =>{
    if(err) throw err.message;
    console.log(data)
})

(async (file, data) => {
  try {
    await fs.writeFile(file, data);
    console.log("done!");
  } catch (e) {
    console.log(e.message);
  }
})("data/dataPromise.txt", "Hello 👋 i am promise data");

(async (file, code) => {
  try {
    const returnData = await fs.readFile(file, code);
    console.log("read :)",returnData);
  } catch (e) {
    console.log(e.message)
  }
})("data/dataPromise.txt","utf-8")

// appendFileSync
fs.appendFileSync("data/dataSync.txt",`\n${new Date().toLocaleTimeString()} Hello i am append Sync..`)
console.log("sync apeended")
//appendFile
fs.appendFile("data/dataAsync.txt",`\n${new Date().toLocaleTimeString()} Hello i am Async.`,(err) =>{
  if(err) throw err.message;
  console.log("async apended!")
})

//Advance for large file handle
//createWriteStream
const write = fs.createWriteStream("data/bigFile.txt");
write.write("\nprint1", (err) => {
  if (err) return;
  console.log("chunk1")
})
write.write("\nprint2",(err)=>{
  if(err) return;
  console.log("chunk2")
})
write.write("\nprint3",(err)=>{
  if(err) return;
  console.log("chunk3")
})
write.end("\nend",(err)=>{
  if(err) return;
  console.log("end")
})

// createReadStream
const read = fs.createReadStream("data/bigFile.txt","utf-8");

read.on("data",(chunk) =>{
  console.log("chunk: ",chunk)
})
read.on("end",() =>{
  console.log("completed read!")
})
read.on("error",(err) =>{
  console.log("error")
})

//folder operations createf
//sync ver  
//sync ver  
fs.mkdirSync("folder");
fs.rmSync("folder", { recursive: true, force: true });

//sync with recursive  
fs.mkdirSync("folder/a/b", { recursive: true });
fs.rmSync("folder", { recursive: true, force: true })

//async  
fs.mkdir("asyncFolder", (err) => {
  if (err) return console.log(err.message);
  console.log("async folder created!")

  fs.rm("asyncFolder", { recursive: true, force: true }, (err) => {
    if (err) return console.log(err.message);
    console.log("done")
  })
})

//async with recursive  
fs.mkdir("asyncFolder/a/b", { recursive: true }, (err) => {
  if (err) return console.log(err.message);
  console.log("async folder created recursive")

  fs.rm("asyncFolder", { recursive: true, force: true }, (err) => {
    if (err) return console.log(err.message);
    console.log("delete")
  })
})

//promises based operations  
async function create() {
  try {
    await f.mkdir("promisesDir", { recursive: true });
    console.log("created promises")
  } catch (e) {
    console.log(e.message)
  }
}
create();
async function del() {
  try {
    await f.rm("promisesDir", { recursive: true, force: true });
    console.log("deleted promises")
  } catch (e) {
    console.log("e.message")
  }
}

// readdir
fs.readdir("data",(err,data) =>{
  if(err) return console.log(err.message);
  data.forEach(file =>{
    console.log("file:",file)
  })
})
//details
fs.readdir("data",{withFileTypes:true},(err,files)=>{
  if(err) return console.log(err.message);
  files.forEach(file =>{
    console.log("file",file.name,file.isDirectory(),file.isFile())
  })
})

sync version blocking

//create folder
fs.mkdir("check",{recursive:true},(err)=>{
  if(err) return console.log(err.message);
  console.log("created")
})

//rename
fs.rename("check","newData",() =>{});

//file create insid e of newData
fs.writeFile("newData.txt","no anything here right now",(err) =>{
  if(err) return console.log(err.message);
  console.log("done")
});

fs.writeFile("remove.txt","empty data",(err) =>{
  if(err) return console.log(err.message);
  console.log("done")
});

//move with rename
fs.rename("newData.txt","newData/newData.txt",() =>{})

//unlink
fs.unlink("remove.txt",(err) =>{
  if(err) return console.log(err.message);
  console.log("deleted!")
})


//stat of file
fs.stat("data/dataSync.txt", (err, state) => {
  if (err) return console.log(err.message);
  console.log("modified", state.mtime);
  console.log("created time:", state.birthtime);
  console.log("size", state.size);
  console.log("file", state.isFile());
  console.log("directory", state.isDirectory());
});
//check exist or not for file
if (fs.existsSync("data/dataSync.txt")) {
  console.log("file exist");
} else {
  console.log("no exist");
}
//permission check for files
//read
try {
  await f.access("data/dataAsync.txt", f.constants.R_OK);
  console.log("Readable file");
} catch {
  console.log("no readable");
}
//write
try {
  await f.access("data/dataAsync.txt", f.constants.W_OK);
  console.log("Writable file");
} catch {
  console.log("no writable");
}
//File
try {
  await f.access("data/dataAsync.txt", f.constants.F_OK);
  console.log(" file");
} catch {
  console.log("no file");
}
//executable
try {
  await f.access("data/dataAsync.txt", f.constants.X_OK);
  console.log("Excutable file");
} catch {
  console.log("no excutable");
}

//change mode
//full control
fs.chmod("data/dataSync.txt", 0o775, (err) => {
  if (err) return console.log(err.message);
  console.log("get full access")
})

//executable 
fs.chmod("data/dataSync.txt",0o755,(err) =>{
    if(err) return console.log(err.message);
      console.log("excutable")
      
})
//normal file
fs.chmod("data/dataSync.txt",0o644,(err) =>{
  if(err) return console.log(err.message);
  console.log("normal")
})
//private file
fs.chmod("data/dataSync.txt",0o600,(err) =>{
  if(err) return console.log(err.message);
  console.log("private file")
})

//trigger appenf txt on 
fs.appendFile("data/dataAsync.txt","some data",(err) =>{
  if(err) return console.log("err");
  console.log("done!")
});
//watch for files system
fs.watch("data/dataAsync.txt",(changes,file) =>{
  console.log("changes",changes);
  console.log("file name", file)
})


//later will be learn

// low level fd = file description 
fs.read()
fs.write()
fs.open()
fs.close()

fs.link
fs.symlink

*/