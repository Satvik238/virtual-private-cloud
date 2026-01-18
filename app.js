const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const userRouter = require('./routes/user.routes')




const uploadRouter = require('./routes/upload.routes');




const connecToDB = require('./config/db');
connecToDB();
const cookieparser = require('cookie-parser');

const app = express();
const indexRouter = require('./routes/index.routes')

app.set('view engine', 'ejs');
app.use(cookieparser());
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/',indexRouter)
app.use('/user', userRouter)
app.use('/', uploadRouter);

app.listen(3000,()=> {
    console.log('server is running on port 3000')
});