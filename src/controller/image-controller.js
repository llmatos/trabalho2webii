import { inserir, listarImagens } from "../model/image-dao.js";
import formidable from "formidable";


export async function main(req, res) {
    let { sort } = req.query;
    const itensPorPagina = 4;
    const paginaAtual = +req.query.page || 1;
    let filter = {};
    if (sort === 'newest') {
        filter = { createdAt: 'desc' };
    } else if (sort === 'oldest') {
        filter = { createdAt: 'asc' };
    } else if (sort === 'least') {
        filter = { Vote: { _count: 'asc' } };
    } else {
        filter = {
            Vote: { _count: 'desc' }
        }
        sort = 'most';
    }
    const imagens = await listarImagens(filter);
    const totalImagens = imagens.length;
    const totalPaginas = Math.ceil(totalImagens / itensPorPagina);
    const skip = (paginaAtual - 1) * itensPorPagina;
    const imagensPaginadas = imagens.slice(skip, skip + itensPorPagina);
    const imagemInicial = skip;
    const imagemFinal = skip + itensPorPagina;

    res.render('main', { 
        images: imagensPaginadas,
        totalDePaginas: totalPaginas,
        paginaAtual: paginaAtual,
        totalImagens: totalImagens,
        imagemInicial: imagemInicial,
        imagemFinal: imagemFinal,
        filtro: sort
     });
}

export async function home(req, res) {
    const imagens = await listarImagens();
    res.render('home', { images: imagens });
}


export function publishForm(req, res) {
    res.render('publish');
}


export function publish(req, res, next) {

    const form = formidable({
        uploadDir: './public/uploads',
        keepExtensions: true,
        createDirsFromUploads: true
    });

    form.parse(req, (err, fields, files) => {
        if (err) {
            next(err);
            return;
        }
        const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
        const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
        const destinationLink = Array.isArray(fields.destinationLink) ? fields.destinationLink[0] : files.destinationLink;


        const url = files.imagem[0].newFilename;


        inserir(
            title,
            description,
            url,
            destinationLink,
            req.session.user.id
        );

        res.redirect('/images/main');
    });

}