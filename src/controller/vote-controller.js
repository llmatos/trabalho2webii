import { votarImagem } from "../model/vote-dao.js";

export async function votar(req, res) {
    try {
        const { imageId, voto } = req.body;
        const userId = req.session.user.id;
        const value = voto === 'up' ? 1 : -1;
        const imageIdNum = parseInt(imageId);
        await votarImagem(userId, imageIdNum, value);
        res.redirect('/images/main');
        
    } catch (error) {
        console.log(error);
        res.redirect('/images/main');
    }
}