import { Router } from "express";
import { editUserForm, editarUser, deleteUser, exportUsers} from "../controller/users-controller.js";
import { onlyAdmin  } from "../middlewares/isAdmin.js";



const usersRouter = Router();

const respostaPadrao = (req, res) => { res.send("Funciona")};



usersRouter.get('/editar/:id', editUserForm);
usersRouter.post('/editar/:id', editarUser);
usersRouter.post('/delete/:id', onlyAdmin, deleteUser);
usersRouter.get('/export', exportUsers);

export { usersRouter};