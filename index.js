import fs from "fs/promises";
import path from "path";
import chalk from "chalk";

const pasta = "./storage";
const arquivo = path.join(pasta, "aula05.txt");

async function executar() {
  try {
    console.log(chalk.blue("🔧 Iniciando atividade..."));

    // Criar pasta se não existir
    await fs.mkdir(pasta, { recursive: true });
    console.log(chalk.yellow("📁 Pasta 'storage' verificada/criada"));

    // Conteúdo do arquivo
    const conteudo = `Aula 05 - Manipulação de arquivos com Node.js.

Arquivo criado com sucesso durante a atividade final.`;

    // Criar arquivo
    await fs.writeFile(arquivo, conteudo);
    console.log(chalk.green("📄 Arquivo criado com sucesso"));

    // Ler arquivo
    const leitura = await fs.readFile(arquivo, "utf-8");

    console.log(chalk.cyan("\n📖 Conteúdo do arquivo:"));
    console.log(chalk.white(leitura));

    console.log(chalk.green("\n✅ Atividade finalizada com sucesso!"));
  } catch (erro) {
    console.log(chalk.red("❌ Erro ao executar:"), erro);
  }
}

executar();