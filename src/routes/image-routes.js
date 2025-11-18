import { publishForm, publish, main } from '../controller/image-controller.js';

import { Router } from "express";

const imagesRouter = Router();

imagesRouter.get('/publish/', publishForm);
imagesRouter.post('/publish/', publish);
imagesRouter.get('/main', main);


export { imagesRouter};