import fs from "fs/promises";
import path from "path";

class CreateFileController {
  async handle(req, res) {
    const { name, content } = req.body;

    if (!name || !content) {
      return res.status(400).json({ error: "Nome e conteudo sao obrigatorios." });
    }

    const filePath = path.join("storage", name);

    try {
      await fs.mkdir("storage", { recursive: true });
      await fs.writeFile(filePath, content);
      return res.status(201).json({ message: "Arquivo criado com sucesso." });
    } catch (erro) {
      return res.status(500).json({ error: "Erro ao criar o arquivo." });
    }
  }
}

export default new CreateFileController();
