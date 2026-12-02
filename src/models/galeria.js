import pool from "../config/database.js";

export async function buscarImagensAleatorias() {
    const resultado = await pool.query(
        "SELECT * FROM galeria ORDER BY RANDOM() LIMIT 3"
    );
    
    return resultado.rows;
};

export async function buscarImagens(ordem = "DESC") {

    const direcao = ordem === "ASC" ? "ASC" : "DESC";
    const resultado = await pool.query(
        `SELECT * FROM galeria ORDER BY criada_em ${direcao}`
    );

    return resultado.rows;
}

//criar
export async function criarImagem(imagemUrl, publicId) {
    const resultado = await pool.query(
        `INSERT INTO galeria (imagem_url, public_id)
         VALUES ($1, $2)
         RETURNING *`,
        [imagemUrl, publicId]
    );

    return resultado.rows[0];
}

//excluir
export async function excluirImagem(id) {
    const resultado = await pool.query(
        `DELETE FROM galeria
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return resultado.rows[0];
}