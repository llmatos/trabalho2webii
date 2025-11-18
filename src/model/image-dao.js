import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(
    {
        log: ['query', 'info', 'warn', 'error'],
    });

export async function inserir(title, description, url, destinationLink, userId) {
    try {
        const linkFinal = destinationLink ? destinationLink : null;
        const image = await prisma.image.create({
            data: {
                title,
                description,
                url,
                destinationLink: linkFinal,
                userId
            }
        });

        return image;
    } catch (error) {
        console.error("Erro ao inserir  imagem:", error);
        throw new Error("Não foi possivel salvar a imagem");
    }
}

export async function listarImagens(filter) {
    const imagens = await prisma.image.findMany({

            orderBy:
                filter
            ,
            include: {
                usuario: true,
                Vote: true
            }
        });
    
   


    return imagens;

}