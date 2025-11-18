import { Router } from 'express';

import { login, mostraTelaLogin, logout, singup, criarUser } from '../controller/auth-controller.js';

const authRouter = Router();

authRouter.get('/login', mostraTelaLogin);
authRouter.post('/login', login);
authRouter.get('/logout', logout);
authRouter.get('/singup', singup);
authRouter.post('/singup', criarUser);

export { authRouter }