import { findById } from "../config/db.js";

export function isAdmin(req, res, next) {
    const {id} = req.params;
    const user = findById(parseInt(id))
    if (user.role != 'Admin') {
        return next();
        
    }

    res.send('Usuários Admin não podem ser excluídos!');
}