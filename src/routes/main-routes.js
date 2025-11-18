import  { Router } from 'express';
import { home } from '../controller/image-controller.js';


export const mainRouter = Router();

mainRouter.get('/', home);