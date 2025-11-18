import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient(
    {
        log: ['query', 'info', 'warn', 'error'],
    });

export async function votarImagem(userId, imageId, value) {
    try {
        const vote = await prisma.vote.upsert({
            where: {
                userId_imageId: {
                    userId: userId,
                    imageId: imageId
                }
            },
            update: {
                value: value},
            create: {
                userId: userId,
                imageId: imageId,
                value: value
            }
        });
        return vote;
    } catch (error) {
        console.error("Erro ao registrar voto:", error);
        throw new Error("Não foi possivel registrar o voto");


    }
}

