import { Temporal } from "@js-temporal/polyfill";
const db = [
    {
        id: 1,
        name: "Vinicius Fritzen Machado",
        username: "@vfmachado",
        role: "Admin",  // tipo
        status: "Active",
        email: "vinicius.machado@riogrande.ifrs.edu.br",
        createdAt: "2025-02-26"
    },
    {
        id: 2,
        name: "Theodoro Araujo Fritzen",
        username: "@theo",
        role: "Manager",  // tipo
        status: "Suspended",
        email: "vinicius.machado@riogrande.ifrs.edu.br",
        createdAt: "2025-08-26"
    },
    {
        id: 3,
        name: "David Maiato",
        username: "@david",
        role: "Editor",  // tipo
        status: "Invited",
        email: "david.maioto@aluno.riogrande.ifrs.edu.br",
        createdAt: "2024-08-26"
    },
    {
        id: 4,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2022-08-26"
    },
     {
        id: 5,
        name: "Matheus Santos",
        username: "@mateus",
        role: "Manager",  // tipo
        status: "Suspended",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2022-08-26"
    },
     {
        id:6,
        name: "Tadeu Silva",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2022-07-26"
    },
     {
        id: 7,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2022-05-26"
    }
    , {
        id: 8,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2022-07-26"
    }
    , {
        id: 9,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2015-12-01"
    },
     {
        id: 10,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2016-02-14"
    },
     {
        id: 11,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2017-11-15"
    },
     {
        id: 12,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2019-01-06"
    },
     {
        id: 13,
        name: "Diego Summer",
        username: "@diego",
        role: "Manager",  // tipo
        status: "Active",
        email: "diego.summer@aluno.riogrande.ifrs.edu.br",
        createdAt: "2020-03-20"
    }
    

]

export function select(busca, role, status, sort) {
    let dadosFiltrados = [...db];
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


    return [...dadosOrdenados];
}

export function inserir(aluno) {
    aluno.id = db.length +1;
    db.push(aluno);
    console.log(db);
    
}

export function remover(id) {
    const index = db.findIndex(user => user.id == id);
    db.splice(index, 1);
}
// export function editar(index){
//     db[index-1] = aluno;
// }

export function findById(id){
    const index = db.findIndex(user => user.id == id);
    return db[index];
}

export function updateUser(id, user) {
    
    console.log('user: ',user);
    const index = db.findIndex(user => user.id == id);
    db[index] = user;
    console.log('user atualizado!');
    
}

