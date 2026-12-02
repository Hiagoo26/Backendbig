import { criarAvaliacao, buscarAvaliacoes, buscarAvaliacoesAleatorias } from "../models/avaliacoes.js";

//criar
export async function cadastrarAvaliacao(req, res) {
    try {
        const { nome_cliente, nota, texto } = req.body;

        if (!nome_cliente || !nota || !texto) {
            return res.status(400).json({
                mensagem: "Preencha todos os campos."
            });
        }

        const notaNumero = Number(nota);

        if (!Number.isInteger(notaNumero) || notaNumero < 1 || notaNumero > 5) {
            return res.status(400).json({
                mensagem: "A nota deve ser um número inteiro de 1 a 5."
            });
        }

        const novaAvaliacao = await criarAvaliacao(nome_cliente, notaNumero, texto);

        return res.status(201).json({
            mensagem: "Avaliação enviada com sucesso!",
            avaliacao: novaAvaliacao
        });

    } catch (error) {
        console.error("Erro ao criar avaliação:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}

//listar tudo
export async function listarAvaliacoes(req, res) {
    try {
        const { ordenarPor, ordem } = req.query;

        const avaliacoes = await buscarAvaliacoes(ordenarPor, ordem);

        return res.status(200).json(avaliacoes);

    } catch (error) {
        console.error("Erro ao listar avaliações:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}

//listar aleatorio
export async function listarAvaliacoesAleatorias(req, res) {
    try {
        const avaliacoes = await buscarAvaliacoesAleatorias();

        return res.status(200).json(avaliacoes);

    } catch (error) {
        console.error("Erro ao buscar avaliações aleatórias:", error);

        return res.status(500).json({
            mensagem: "Erro no servidor."
        });
    }
}