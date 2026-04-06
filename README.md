# Nodejs notes complete for backend developer

## *Includes these topics*

```JavaScript
01:
File-system {import fs from "node:fs/promises"}
02
http {import http from "node:http}
03
url new URL(input,base), for param query new URLSearchParams(myurl.search)

ex-
for absolute path:
new URL(`http://${req.headers.host}${req.url}`)
for relative path:
new URL(req.url,`http://${req.headers.host}`)
if input is absolute, then no need of base
else input is relative, then need of base.

04
Operating-System {import os from "node:os"}

05
Path-module {import path from "node:path"}
```
