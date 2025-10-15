import { Temporal } from "@js-temporal/polyfill";
import { findById, inserir, remover, select, updateUser } from "../model/user-dao.js";
import { createObjectCsvWriter } from "csv-writer";

// utilizando sem classe

export function mostraListaUsuarios(req, res) {

    const { busca, role, status, sort } = req.query;
    const itensPorPagina = 5;
    const paginaAtual = +req.query.page || 1;

    let dadosOrdenados = select(busca, role, status, sort);


    const totalUsers = dadosOrdenados.length;
    const totalPaginas = Math.ceil(totalUsers / itensPorPagina);
    const skip = (paginaAtual - 1) * itensPorPagina;
    const dadosPaginados = dadosOrdenados.slice(skip, skip + itensPorPagina)
    const userInicial = skip;
    const userFinal = skip + itensPorPagina;

    res.render('users-lista', {
        dadosFiltrados: dadosPaginados,
        totalDePaginas: totalPaginas,
        paginaAtual: paginaAtual,
        totalUsuarios: totalUsers,
        filtros: { busca, role, status, sort },
        userInicial, userFinal

    });
}

export function criarUser(req, res) {
    const aluno = req.body;
    console.log({ body: req.body });
    aluno.createdAt = Temporal.Now.plainDateISO().toString();
    inserir(aluno);
    res.redirect('/');
}

export function createUserForm(req, res) {
    res.render('create-user')
}



// export function encontrarUser(req, res) {

//     res.render('edit-user', {user});

// }

export function editUserForm(req, res) {
    const { id } = req.params;
    console.log({ id });
    let ID = parseInt(id)
    const user = findById(ID);
    console.log('User no Edit user fomr: ', ID);
    console.log('user do findibyid no edituser: ', user);


    res.render('edit-user', { user })
}

export function editarUser(req, res) {
    const user = req.body;
    const { id } = req.params;
    console.log('Id no editarUSer: ', id);

    console.log('editarUser: ', user);
    updateUser(parseInt(id), user)
    res.redirect('/')
}

export function deleteUser(req, res) {
    try {
        const { id } = req.params;
        
        const userToBeDeleted = findById(parseInt(id));
        if (!userToBeDeleted) {
            return res.status(404).json({ message: 'Usuário não encontrado!'});
        }
        if (userToBeDeleted.role === 'Admin') {
            return res.status(400).json({message: 'Admins não podem ser excluídos!'})
        }
        remover(parseInt(id));

        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro interno no servidor.' });
    }
}

export async function exportUsers(req, res) {
    const users = select();
    const filePath = './usuarios-exportados.csv';

    const csvWriter = createObjectCsvWriter({
        path: filePath,
        header: [
            { id: 'id', title: 'ID' },
            { id: 'name', title: 'NAME' },
            { id: 'email', title: 'EMAIL' },
            { id: 'role', title: 'ROLE' },
            { id: 'status', title: 'STATUS' },
            { id: 'createdAt', title: 'CREATEDAT' }

        ]
    });

    try {
        await csvWriter.writeRecords(users);
        res.download(filePath, 'base_usuarios.csv', (err) => {
            if (err) {
                console.error('Erro ao fazer o download ', err);

            }
        });
    } catch (error) {
        console.error('Erro ao gerar o arquivo', error);
        res.status(500).send("Erro ao gerar o relatório.");
    }

}