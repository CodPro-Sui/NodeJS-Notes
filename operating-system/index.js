import { openAsBlob } from "node:fs";
import os, { hostname } from "node:os";
import { convertProcessSignalToExitCode } from "node:util";

/*

//platfrom 
console.log("platform");
console.log(os.platform());
//alternative rule
console.log(process.platform);

//type return
console.log("type");
console.log(os.type())


//release 
console.log("release");
console.log(os.release());

//version
console.log("version");
console.log(os.version());

//hostname
console.log("hostname");
console.log(os.hostname())


//cpu info
console.log("cpus");
console.log(os.cpus().length);
//arch
console.log("architechture");
console.log(os.arch())

//loadavg
console.log("loadaverage");
console.log(os.loadavg())


//totalmem
console.log("totalmem");
console.log((os.totalmem() / 1024 ** 3).toFixed(2));
//freemem
console.log("freemem");
console.log((os.freemem() / 1024 ** 3).toFixed(2))


//userinfo
console.log("userinfo");
console.log(os.userInfo());


//network interfaces
console.log("network info")
console.log(os.networkInterfaces())

//uptime
console.log("uptime");
console.log(os.uptime())

//homedir
console.log("homedir");
console.log(os.homedir());
//temdir
console.log("tmpdir");
console.log(os.tmpdir())
*/

//constants
console.log("constants");
console.log(os.constants)