import { findByEmail } from "../model/user-dao.js";

export function mostraTelaLogin(req, res) {
    res.render('auth-login');
}

export function login(req, res) {
    const {email, password} = req.body
    console.log(`email da req: ${email} e password da req: ${password}`);
    const user = findByEmail(email);
    console.log("email do findby: ",user.email)
    console.log("email do findby: ",user.password)

    if (user.email === email && password === user.password) {
        req.session.autenticado = true;
        req.session.username = user.name;
        req.session.role = user.role;
        res.redirect('/users/lista')
    } else {
        res.send("Credenciais incorretas!");
    }
}

export function logout(req, res) {
    req.session.destroy((err) => {
         if (err) {
        return console.log(err);
        
    } else {
        res.redirect('/auth/login');
    }
    });
   
}
