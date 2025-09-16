import express from 'express';
import { usersRouter } from './routes/users-routes.js';
import { logMiddleware } from './middlewares/log.js';


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use(logMiddleware);

app.set("view engine", "ejs");
app.set("views", "./src/views");



app.use('/users', usersRouter);


app.get('/', (req, res) => {
    res.redirect('/users/lista');
});


app.use((req, res) => {
    res.status(404).send("Not found");
});


app.listen(3000, () => {
    console.log("Escutando na porta 3000");
    
})