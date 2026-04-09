import { db } from "../db.js";

export const listarJogos = (_, res) => {
  const q = "SELECT id, titulo, genero, plataforma, ano_lancamento, desenvolvedora, nota, descricao FROM jogos ORDER BY id DESC";

  db.query(q, (err, data) => {
    if (err) return res.json(err);

    return res.status(200).json(data);
  });
};



export const getJogoId = (req, res) => {
  const { id } = req.params;
  const q = "SELECT * FROM jogos WHERE id = ?";

  db.query(q, [id], (err, data) => {
    if (err) return res.json(err);

    return res.status(200).json(data);
  });
};


// adicionar usuarios
export const addJogo = (req, res) => {
    const { titulo, genero, plataforma, ano_lancamento, desenvolvedora, nota, descricao } = req.body;
    const query = 'INSERT INTO jogos (titulo, genero, plataforma, ano_lancamento, desenvolvedora, nota, descricao) VALUES (?, ?, ?, ?, ?, ?, ?)';

    db.query(query, [
        titulo,
        genero,
        plataforma,
        Number(ano_lancamento),
        desenvolvedora,
        Number(nota),
        descricao || null,
      ],
       (err, data) => {
        if (err) return res.json(err);
        return res.status(200).json({mensagem: "Jogo criado com sucesso"});
    });
};


// PUT para editar usuarios
export const atualizarJogo = (req, res) => {
    const {id} = req.params;
    const {titulo, genero, plataforma, ano_lancamento, desenvolvedora, nota, descricao} = req.body;
    const query =       
      `
        UPDATE jogos
        SET titulo = ?, genero = ?, plataforma = ?, ano_lancamento = ?, desenvolvedora = ?, nota = ?, descricao = ?
        WHERE id = ?
      `;

    db.query(query, [titulo, genero, plataforma, Number(ano_lancamento), desenvolvedora, Number(nota), descricao || null, id],
       (err, data) => {
        if (err) return res.json(err);
        return res.status(200).json({mensagem: "Jogo atualizado com sucesso!"});
    })
};


// DELETE para deletar usuarios
export const retirarJogo = (req, res) => {
    const {id} = req.params;
    const query = 'DELETE FROM jogos WHERE id = ?';

    db.query(query, [id], (err, data) => {
        if (err) return res.json(err);
        return res.status(200).json({mensagem: "Jogo Removido da biblioteca com sucesso!"})
    })
};

