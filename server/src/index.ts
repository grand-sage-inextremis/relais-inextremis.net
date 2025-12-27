import 'dotenv/config';
import express from 'express';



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



app.get('/', function (req, res)
{
	res.status(200).send("Homepage");
});



app.listen(PORT, HOSTNAME, function ()
{
	console.log('Server running...');
});
