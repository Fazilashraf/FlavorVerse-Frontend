import { Component, Input, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { RecipeModel } from '../Model/recipeModel';

@Component({
  selector: 'app-manage-recipe',
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css'
})
export class ManageRecipeComponent implements OnInit {

  recipeList: any = []             //To Hold All Recipes Data
  cuisineType: any = []            //To Hold All Cuisine Type Data
  nestedMealArray: any = []        //To Hold All Meal Type Data
  newMealArray: any = []           //To Hold All Meal Details Into Single Array
  updateMealArray: any = []        //Meals Array Without Duplications
  dummyRecipeList: any = []        //To Hold Dummy All Recipe Data
  searchKey: string = ""           //To Hold Search Value From Input Box
  recipeDetails: RecipeModel = {}  //To Hold Input Values
  ingredientsArray: any = []       //To Hold Incredients Input Values
  instructionArray: any = []       //To Hold Instruction Input Values
  mealArray: any = []              //To Hold Meal Details

  @Input() id!: string

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.getAllRecipes()
  }

  getAllRecipes() {
    this.api.getAllRecipeAPI().subscribe({
      next: (res: any) => {
        console.log(res);

        if (this.id) {
          this.recipeDetails = res.find((item: any) => item._id == this.id)
          this.ingredientsArray = this.recipeDetails.ingredients
          this.instructionArray = this.recipeDetails.instructions
          this.mealArray = this.recipeDetails.mealType
        }

        this.recipeList = res
        this.dummyRecipeList = res
        // Cuisine Filter
        this.recipeList.forEach((item: any) => {
          !this.cuisineType.includes(item.cuisine) && this.cuisineType.push(item.cuisine)
        });
        console.log(this.cuisineType);
        // Meal Filter
        this.nestedMealArray = this.recipeList.map((item: any) => item.mealType)
        console.log(this.nestedMealArray);
        this.newMealArray = this.nestedMealArray.flat()

        this.newMealArray.forEach((item: any) => {
          !this.updateMealArray.includes(item) && this.updateMealArray.push(item)
        });
        console.log(this.updateMealArray);
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  addIngredients(Ingredients: any) {
    console.log(Ingredients.value);
    this.ingredientsArray.push(Ingredients.value)
    console.log(this.ingredientsArray);
    Ingredients.value = ''
  }

  deleteIngredient(ingredient: any) {
    this.ingredientsArray = this.ingredientsArray.filter((item: any) => item != ingredient)
  }

  addInstruction(Instruction: any) {
    console.log(Instruction.value);
    this.instructionArray.push(Instruction.value)
    console.log(this.instructionArray);
    Instruction.value = ''
  }

  deleteInstruction(instruction: any) {
    this.instructionArray = this.instructionArray.filter((item: any) => item != instruction)
  }

  selectMeal(event: any) {
    console.log(event.target.checked);
    if (event.target.checked) {
      this.mealArray.push(event.target.name)
      console.log(this.mealArray);
    }
    else {
      this.mealArray.filter((item: any) => item != event.target.name)
    }
  }

  addRecipe() {
    this.recipeDetails.ingredients = this.ingredientsArray
    this.recipeDetails.instructions = this.instructionArray
    this.recipeDetails.mealType = this.mealArray
    console.log(this.recipeDetails);

    if (
      !this.recipeDetails.name ||
      !this.recipeDetails.prepTimeMinutes ||
      !this.recipeDetails.cookTimeMinutes ||
      !this.recipeDetails.servings ||
      !this.recipeDetails.difficulty ||
      !this.recipeDetails.cuisine ||
      !this.recipeDetails.caloriesPerServing ||
      !this.recipeDetails.image ||
      this.ingredientsArray.length === 0 ||
      this.instructionArray.length === 0 ||
      this.mealArray.length === 0
    ) {
      alert("Please fill all fields before adding the recipe.")
      return
    }

    this.api.AddRecipeAPI(this.recipeDetails).subscribe({
      next: (res: any) => {
        console.log(res);
        alert("Recipe Added Successfully")
      },
      error: (err: any) => {
        console.log(err);
        alert("Failed to add recipe: " + err.error)
      }
    })
  }
  
  
  updateRecipe(){
    console.log(this.recipeDetails);
    //1. Add instruction,ingredients and updateMealsArray to recipeDetails
    this.recipeDetails.ingredients=this.ingredientsArray
    this.recipeDetails.instructions=this.instructionArray
    this.recipeDetails.mealType=this.updateMealArray

    //2. Check all Fields have values
    if (
      !this.recipeDetails.name ||
      !this.recipeDetails.prepTimeMinutes ||
      !this.recipeDetails.cookTimeMinutes ||
      !this.recipeDetails.servings ||
      !this.recipeDetails.difficulty ||
      !this.recipeDetails.cuisine ||
      !this.recipeDetails.caloriesPerServing ||
      !this.recipeDetails.image ||
      this.ingredientsArray.length === 0 ||
      this.instructionArray.length === 0 ||
      this.mealArray.length === 0
    ) {
      alert("Please fill all fields before Updating the recipe.")
      return
    }
    else{
      this.api.updateRecipeAPI(this.id,this.recipeDetails).subscribe({
        next: (res: any) => {
        console.log(res);
        alert("Recipe Updated Successfully")
      },
      error: (err: any) => {
        console.log(err);
        alert("Failed to Update recipe: " + err.error)
      }
      })
    }
      
  }

}
