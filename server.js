// create a recipe api with endpoints post /api/recipes to take ingredients instructions cookTime tags , get /api/recipes to get recipes, put /api/recipes/:id to update ingredients instructions cookTime tags or  difficulty, delete /api/recipes/:id to delete a recipe by id 
const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const app = express();
const port = 3000;
app.use(bodyParser.json());

let recipes = [];
// Create a new recipe
app.post('/api/recipes', (req, res) => {
    const { ingredients, instructions, cookTime, tags } = req.body;
    const newRecipe = {
        id: uuidv4(),
        ingredients,
        instructions,
        cookTime,
        tags
    };
    recipes.push(newRecipe);
    res.status(201).json(newRecipe);
});

// Get all recipes
app.get('/api/recipes', (req, res) => {
    res.json(recipes);
}); 
// Update a recipe by id
app.put('/api/recipes/:id', (req, res) => {
    const { id } = req.params;
    const { ingredients, instructions, cookTime, tags, difficulty } = req.body;
    const recipe = recipes.find(r => r.id === id);
    if (recipe) {
        if (ingredients) recipe.ingredients = ingredients;
        if (instructions) recipe.instructions = instructions;
        if (cookTime) recipe.cookTime = cookTime;
        if (tags) recipe.tags = tags;
        if (difficulty) recipe.difficulty = difficulty;
        res.json(recipe);
    } else {
        res.status(404).json({ message: 'Recipe not found' });
    } 
});
// Delete a recipe by id
app.delete('/api/recipes/:id', (req, res) => {
    const { id } = req.params;
    const index = recipes.findIndex(r => r.id === id);
    if (index !== -1) {
        recipes.splice(index, 1);
        res.status(204).end();
    } else {
        res.status(404).json({ message: 'Recipe not found' });
    }
});
app.listen(port, () => {
    console.log(`Recipe API server running at http://localhost:${port}`);
});


