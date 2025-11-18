import db from '../config/db.js';
import { PrismaClient } from "@prisma/client"; 


const prisma = new PrismaClient(
  {
    log: ['query', 'info', 'warn', 'error'],
  }

);

export function select(busca, role, status, sort) {
    const stm = db.prepare('SELECT * FROM users');
    let dadosFiltrados = stm.all();
    if (busca) {
        dadosFiltrados = dadosFiltrados.filter(user => user.name.toLowerCase().includes(busca.toLowerCase()));
    }
    if (role) {
        dadosFiltrados = dadosFiltrados.filter(user => user.role.toLowerCase().includes(role.toLowerCase()));
    }
    if (status) {
        dadosFiltrados = dadosFiltrados.filter(user => user.status.toLowerCase().includes(status.toLowerCase()));
    }
    let dadosOrdenados = dadosFiltrados;
    if (sort === 'az') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'za') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'newest') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => Temporal.PlainDate.compare(b.createdAt, a.createdAt));
    } else if (sort === 'oldest') {
        dadosOrdenados = dadosOrdenados.sort((a, b) => Temporal.PlainDate.compare(a.createdAt, b.createdAt));
    }

    console.log(dadosOrdenados);
    
    return dadosOrdenados;
}

export async function inserir(name, email, password) {
  try {
     const user = await prisma.usuario.create({
    data: {
        name,
        email,
        password
    }
   });
   console.log(user);
    return user;
  } catch (error) {
    console.error("Erro ao inserir usuário:", error);
    throw new Error("Não foi possivel cadastrar o usuário");    
  }
}

export function remover(id) {
   const stmt = db.prepare('DELETE FROM users WHERE id = ?;')
   const result = stmt.run(id);
   return result.changes; 
}


export function findById(id){
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?;');
    const result = stmt.get(id);
    return result;
}

export function updateUser(id, user) {
    
    const stmt = db.prepare('UPDATE users SET name = ?, username = ?, email = ?, role = ?, status = ?, password = ? WHERE id = ?;');
    const result = stmt.run(user.name, user.username, user.email, user.role, user.status, user.password, id);
    return result.changes;
    
}

export async function findByEmail(email) {
    const user = await prisma.usuario.findUnique({
        where: { email }
    });
    return user;
}