import 'dotenv/config';
import express from 'express';
import router from './router.js';



let PORT = 8000;
let HOSTNAME = 'localhost';

let app = express();



if (process.env.NODE_PORT)
{
	PORT = parseInt(process.env.NODE_PORT);
}



if (process.env.NODE_HOSTNAME)
{
	HOSTNAME = process.env.NODE_HOSTNAME;
}



app.set('view engine', 'ejs');

app.use('/', router);

app.listen(PORT, HOSTNAME, () => console.log(`Server running on ${HOSTNAME}:${PORT}...`));
