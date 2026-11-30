import express, { type Request, type Response } from 'express';

const server = express();

const APP_NAME = process.env.APP_NAME || 'DEFAULT_APP_NAME';
const PORT = 3000;


server.use('/', (req: Request, res: Response) => {
    res.send(`<h1>Response received from: ${APP_NAME}</h1>`);
    console.log("Request received.");
});

server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});