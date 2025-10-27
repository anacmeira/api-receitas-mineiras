import { PrismaClient } from "@prisma/client";
import { readFile } from "fs/promises";

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("🌱 Iniciando seed do banco de dados...");

    // Ler os dados do arquivo JSON
    const data = await readFile("./data/recipes.json", "utf-8");
    const recipes = JSON.parse(data);

    // Limpar a tabela de receitas
    await prisma.recipe.deleteMany();
    console.log("🗑️  Tabela de receitas limpa");

    // Inserir as receitas
    for (const recipe of recipes) {
      await prisma.recipe.create({
        data: {
          title: recipe.title,
          description: recipe.description,
          image: recipe.image,
          prepTime: recipe.prepTime,
          cookTime: recipe.cookTime,
          servings: recipe.servings,
          ingredients: recipe.ingredients,
          instructions: recipe.instructions,
          category: recipe.category,
          createdAt: new Date(recipe.createdAt),
        },
      });
      console.log(`✅ Receita "${recipe.title}" criada`);
    }

    console.log(
      `\n✨ Seed concluído! ${recipes.length} receitas foram inseridas no banco de dados.`
    );
  } catch (error) {
    console.error("❌ Erro ao executar seed:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
