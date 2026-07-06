import express from "express";
import cors from "cors"
import cookieParser  from "cookie-parser"
const app = express();
import router from './routes/index.js';
import errorHandler from "./middleware/error-handler.middleware.js";

app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
    methods:['GET','POST','PUT','PATCH','DELETE']
}))

app.use(express.static('./public/temp'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser())


app.use('/api',router);
app.use(errorHandler);




export {app}