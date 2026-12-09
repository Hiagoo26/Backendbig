import sharp from "sharp";
import cloudinary from "../config/cloudinary.js";
import { buscarImagensAleatorias, buscarImagens, criarImagem, excluirImagem } from "../models/galeria.js";

sharp.concurrency(1);
sharp.cache({ memory: 50, files: 0, items: 20 });

function enviarParaCloudinary(buffer) {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: "bigink/galeria" },
            (error, result) => (error ? reject(error) : resolve(result))
        );

        stream.end(buffer);
    });
}

//listar aleatorios
export async function listarImagensAleatorias(req, res) {
    try {
        const imagens = await buscarImagensAleatorias();

        return res.status(200).json(imagens);

    } catch (error) {
        console.error("Erro ao buscar imagens aleatórias:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}

//listar todos
export async function listarImagens(req, res) {
    try {
        const { ordem } = req.query;

        const imagens = await buscarImagens(ordem);

        return res.status(200).json(imagens);

    } catch (error) {
        console.error("Erro ao listar imagens:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}

//adiciona
export async function cadastrarImagem(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                mensagem: "Envie uma imagem no campo 'imagem'."
            });
        }

        const bufferOtimizado = await sharp(req.file.buffer, {
            limitInputPixels: 50_000_000
        })
            .rotate()
            .resize({
                width: 1600,
                height: 1600,
                fit: "inside",
                withoutEnlargement: true
            })
            .webp({ quality: 82 })
            .toBuffer();

        const upload = await enviarParaCloudinary(bufferOtimizado);

        const novaImagem = await criarImagem(upload.secure_url, upload.public_id);

        return res.status(201).json({
            mensagem: "Imagem adicionada com sucesso!",
            imagem: novaImagem
        });

    } catch (error) {
        console.error("Erro ao adicionar imagem:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}

//exclui
export async function removerImagem(req, res) {
    try {
        const { id } = req.params;

        const imagemExcluida = await excluirImagem(id);

        if (!imagemExcluida) {
            return res.status(404).json({
                mensagem: "Imagem não encontrada."
            });
        }

        if (imagemExcluida.public_id) {
            try {
                await cloudinary.uploader.destroy(imagemExcluida.public_id);
            } catch (error) {
                console.error("Erro ao apagar no Cloudinary:", error);
            }
        }

        return res.status(200).json({
            mensagem: "Imagem excluída com sucesso!",
            imagem: imagemExcluida
        });

    } catch (error) {
        console.error("Erro ao excluir imagem:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}