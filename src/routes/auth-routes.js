import { Router } from 'express';

import { login, mostraTelaLogin, logout } from '../controller/auth-controller.js';

const authRouter = Router();

authRouter.get('/login', mostraTelaLogin);
authRouter.post('/login', login);
authRouter.get('/logout', logout);

export { authRouter }