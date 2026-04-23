import fs from "fs/promises";
import path from "path";

class DeleteFileController {
  async handle(req, res) {
    const { name } = req.params;

    const filePath = path.join("storage", name);

    try {
      await fs.unlink(filePath);
      return res.status(200).json({ message: "Arquivo deletado com sucesso." });
    } catch (erro) {
      if (erro.code === "ENOENT") {
        return res.status(404).json({ error: "Arquivo nao encontrado." });
      }
      return res.status(500).json({ error: "Erro ao deletar o arquivo." });
    }
  }
}

export default new DeleteFileController();
