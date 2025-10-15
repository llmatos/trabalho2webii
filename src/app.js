import express from 'express';
import session from 'express-session';
import { usersRouter } from './routes/users-routes.js';
import { logMiddleware } from './middlewares/log.js';
import { verificarAutenticacao } from './middlewares/auth.js';
import { authRouter } from './routes/auth-routes.js';


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use(logMiddleware);

app.use(session({
    secret: 'teste-de-autenticacao-com-sessao',
    resave: false,
    saveUninitialized: true,
    cookie: {secure: false}
}));

app.use((req, res, next) => {
    req.session.routes = req.session.routes || [];
    req.session.routes.push(req.url);
    next();
})

app.set("view engine", "ejs");
app.set("views", "./src/views");



app.use('/users', verificarAutenticacao, usersRouter);
app.use('/auth', authRouter);

app.get('/', (req, res) => {
    res.redirect('/users/lista');
});


app.use((req, res) => {
    res.status(404).send("Not found");
});


app.listen(3000, () => {
    console.log("Escutando na porta 3000");
    
})