import { findByEmail } from "../model/user-dao.js";
import bcrypt from "bcryptjs";
import { inserir } from "../model/user-dao.js";

export function mostraTelaLogin(req, res) {
    res.render('login');
}

export async function login(req, res) {
    try {
        const { email, password } = req.body
        const user = await findByEmail(email);
        if (!user) {
            return res.render('login', { mensagem: "Usuário não encontrado. Verifique suas credenciais." });
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (passwordMatch) {
            req.session.autenticado = true;
            req.session.username = user.name;
            req.session.user = user;
            // req.session.role = user.role;
            res.redirect('/images/main');
        } else {
            res.send("Credenciais incorretas!");
        }
    } catch (error) {
        res.render('login', { mensagem: "Erro ao processar login. Verifique suas credenciais." });
    }
}

export function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            return console.log(err);

        } else {
            res.redirect('/');
        }
    });

}

export function singup(req, res) {
    res.render('singup');
}

export async function criarUser(req, res) {
    const {name, email, password} = req.body;
    // user.createdAt = Temporal.Now.plainDateISO().toString();
    const passwordHash = await bcrypt.hash(password, 10);
    await inserir(name, email, passwordHash);
    res.redirect('/');
}
