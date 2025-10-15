import { findById } from "../model/user-dao.js";

// export function isAdmin(req, res, next) {
//     const {id} = req.params;
//     const user = findById(parseInt(id))
//     if (user.role != 'Admin') {
//         return next();
        
//     }

//     res.status(403).json({ message: 'Usuários Admin não podem ser excluídos!' });
// }

export function onlyAdmin(req, res, next) {
    if (req.session.role === 'Admin') {
        return next();
        
    }

    res.status(403).json({ message: 'Acesso negado. Apenas administradores podem executar esta ação.' });
}