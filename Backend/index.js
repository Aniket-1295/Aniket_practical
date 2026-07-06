import "dotenv/config";

import { connectDB } from "./db/index.js";
import {app} from "./app.js";


connectDB().then(()=>{

    app.listen(process.env.PORT,()=>{
        console.log(`server is running on port ${process.env.PORT}`)
    })

}).catch((error)=>{

    console.log(`DB failed to connect ${error}`)

})