import { Temporal } from "@js-temporal/polyfill";
import { findById, inserir, remover, select, updateUser } from "../config/db.js";
import { createObjectCsvWriter } from "csv-writer";

// utilizando sem classe

export function mostraListaUsuarios(req, res) {

    const { busca, role, status, sort } = req.query;
    const itensPorPagina = 5;
    const paginaAtual = +req.query.page || 1;

    let dadosFiltrados = select();
    if (busca) {
        dadosFiltrados = dadosFiltrados.filter(user => user.name.toLowerCase().includes(busca.toLowerCase()));
    }
    if (role) {
        dadosFiltrados = dadosFiltrados.filter(user => user.role.toLowerCase().includes(role.toLowerCase()));
    }
    if (status) {
        dadosFiltrados = dadosFiltrados.filter(user => user.status.toLowerCase().includes(status.toLowerCase()));
    }
    let dadosOrdenados = [...dadosFiltrados];
    if (sort === 'az') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'za') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'newest') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => Temporal.PlainDate.compare(b.createdAt, a.createdAt));
    } else if (sort === 'oldest') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => Temporal.PlainDate.compare(a.createdAt, b.createdAt));
    }

    const totalUsers = dadosOrdenados.length;
    const totalPaginas = Math.ceil(totalUsers / itensPorPagina);
    const skip = (paginaAtual - 1) * itensPorPagina;
    const dadosPaginados = dadosOrdenados.slice(skip, skip + itensPorPagina)
    const userInicial = skip || 1;
    const userFinal = skip+itensPorPagina;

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
    const {id} = req.params;
    console.log('id do usuario a ser removido: ', id)
     console.log('Usuário removido: ', findById(parseInt(id)));
    remover(parseInt(id));
   
    res.redirect('/');
}

export async function exportUsers(req, res) {
    const users = select();
    const filePath = './usuarios-exportados.cvs';

    const csvWriter = createObjectCsvWriter({
        path: filePath,
        header: [
            {id: 'id', title: 'ID'},
            {id: 'name', title: 'NAME'},
            {id: 'email', title: 'EMAIL'},
            {id: 'role', title: 'ROLE'},
            {id: 'status', title: 'STATUS'},
            {id: 'createdAt', title: 'CREATEDAT'}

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