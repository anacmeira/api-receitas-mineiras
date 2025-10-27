import prisma from "../config/database.js";

export const recipeService = {
  findAll: async () => {
    return await prisma.recipe.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  findById: async (id) => {
    return await prisma.recipe.findUnique({
      where: {
        id: Number(id),
      },
    });
  },

  create: async (newRecipeData) => {
    return await prisma.recipe.create({
      data: {
        title: newRecipeData.title,
        description: newRecipeData.description,
        image: newRecipeData.image,
        prepTime: newRecipeData.prepTime,
        cookTime: newRecipeData.cookTime,
        servings: newRecipeData.servings,
        ingredients: newRecipeData.ingredients,
        instructions: newRecipeData.instructions,
        category: newRecipeData.category,
      },
    });
  },

  update: async (id, updatedData) => {
    try {
      return await prisma.recipe.update({
        where: {
          id: Number(id),
        },
        data: updatedData,
      });
    } catch (error) {
      if (error.code === "P2025") {
        return null; // Registro não encontrado
      }
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await prisma.recipe.delete({
        where: {
          id: Number(id),
        },
      });
      return true;
    } catch (error) {
      if (error.code === "P2025") {
        return false; // Registro não encontrado
      }
      throw error;
    }
  },
};
