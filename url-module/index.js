import http from "node:http";
import { url } from "node:inspector";
import { suite } from "node:test";

http.createServer((req, res) => {
   let myurl = new URL(req.url,`http://${req.headers.host}`);
   switch(myurl.pathname){
      case "/life":
         myurl.password = "12345678";
         myurl.username = "codprosui1";
         let pathName = myurl.pathname;
         let search = myurl.search;
         let href = myurl.href;
         let protocol = myurl.protocal;
         let port = myurl.port;
         let hash = myurl.hash;
         let searchparams = myurl.searchParams;
         let pass = myurl.password;
         let username = myurl.username;
         let origin = myurl.origin;

         const storeData = {
            pathName,
            search,
            href,
            protocol,
            port,
            hash,
            searchparams,
            pass,
            username,
            origin
         }
         res.writeHead(200,{"Content-Type":"application/json"});
         res.end(JSON.stringify(storeData));
         break;
      case "/about":
         res.writeHead(200,{"Content-Type":"text/html"});
         res.end("<h1>This about page, CodPro Sui {°_*}</h1>");
         break;
      case "/contacts":
         let html = `
         <address>
         <span>Name: CodPro Sui</span>
         copyright © 2026 resolved.
         </address>
         `;
         res.writeHead(200,{"Content-Type":"text/html"});
         res.end(html)
         break;
      default:
         res.end("This is home page")
   }
}).listen(3000);



//start 
//get query params
http.createServer((req, res) => {
   let serverUrl = new URL(req.url, `http://${req.headers.host}`);

   switch (serverUrl.pathname) {
      case "/user":
         let q = new URLSearchParams(serverUrl.search);
         //get
         let f = q.get("f");
         let l = q.get("l");
         //append 
         q.append("course","c programming language");
         q.append("course","Node.js");
         //set
         q.set("skill","Rust");
         q.set("deleteSkill","noSkill");
         //has
        let hasSkill = q.has("skill");
         //delete
         q.delete("deleteSkill");
         //getAll
         let getAllCourse = q.getAll("course");
         //toString()
        let queryParam = q.toString();
        //for iteration 
        // q.keys(),q.values(),q.entries() for key-value pair [key,value]
        
        const storeData = {
         fullName:`${f} ${l}`,
         hasSkill,
         deleteSkill: q.has("deleteSkill"),
         getAllCourse,
         queryParam
        }
        res.writeHead(200,{"Content-Type":"application/json"});
        res.end(JSON.stringify(storeData))
        
        break;
      default:
         res.end("Home");
   }
}).listen(3000);



