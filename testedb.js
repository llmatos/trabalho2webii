import { PrismaClient } from "@prisma/client";
import { connect } from "ngrok";

const prisma = new PrismaClient(
  {
    log: ['query', 'info', 'warn', 'error'],
  }

);


const insereUsuario = async ({ name, email, cpf, password }) => {
  const usuario = await prisma.usuario.create({
    data: {
      name,
      email,
      cpf,
      password
    }
  });
  console.log(usuario);

};

const buscaUsuarios = async () => {
  const usuarios = await prisma.usuario.findMany();
  console.log(usuarios);


}

const insereProduto = async (produto) => {
  const prod = await prisma.produto.create({
    data: produto
  });
  console.log(prod);
}


const criarPedido = async (idUsuario, idProdutos) => {
  const pedido = await prisma.pedido.create({
    data: {
      usuarioId: idUsuario,
      produtos: {
        connect: idProdutos.map(id => ({ id }))
      },
      total:0,
      status: "separacao"
    },
    include: {
      produtos: true
    }
  })
}

const detalharUsuarioComPedidos = async (id) => {
  const usuario = await prisma.usuario.findUnique({
    where: {id},
    include: {
      pedido: {
        include: {
          produtos: true
        }
      }
    }
  });
  console.log(JSON.stringify(usuario,null,2));
  
}

const main = async () => {
  // await insereUsuario({
  //   name: "guilherme",
  //   email: "guilherme@gmail.com",    
  //   cpf: "65464787812135",
  //   password: "484949654",
  // });

  //  await insereUsuario({
  //   name: "jonas",
  //   email: "jonas@gmail.com",    
  //   cpf: "65461958273135",
  //   password: "48646464654",
  // })
  // await buscaUsuarios();

  // await insereProduto({
  //   nome: "Teclado",
  //   descricao: "Teclado mecanico",
  //   preco: 300
  // });

  // await insereProduto({
  //   nome: "monitor",
  //   descricao: "monitor 4k",
  //   preco: 1500
  // });

  //  await insereProduto({
  //   nome: "mouse",
  //   descricao: "mouse reddragon 4k",
  //   preco: 50
  // });

  // await criarPedido(1, [3]);
  // await criarPedido(1, [1,3]);
  // await criarPedido(2, [2,3]);
  // await criarPedido(3, [3]);
  await detalharUsuarioComPedidos(1);
};

main();

