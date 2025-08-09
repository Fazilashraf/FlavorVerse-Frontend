import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination'
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [SearchPipe, FormsModule, NgxPaginationModule, HeaderComponent, FooterComponent],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent implements OnInit {

  p: number = 1;

  recipeList: any = []          //To Hold All Recipes Data
  cuisineType: any = []         //To Hold All Cuisine Type Data
  nestedMealArray: any = []     //To Hold All Meal Type Data
  newMealArray: any = []        //To Hold All Meal Details Into Single Array
  updateMealArray: any = []     //Meals Array Without Duplications
  dummyRecipeList: any = []     //To Hold Dummy All Recipe Data
  searchKey: string = ""        //To Hold Search Value From Input Box

  constructor(private api: ApiService, private route: Router) { }
  ngOnInit(): void {
    this.getAllRecipes()
  }

  getAllRecipes() {
    this.api.getAllRecipeAPI().subscribe({
      next: (res: any) => {
        console.log(res);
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

  filterRecipe(key: string, value: string) {
    this.recipeList = this.dummyRecipeList.filter((item: any) =>
      item[key].includes(value)
    )
    console.log(this.recipeList);
  }

  viewRecipe(id: any) {
    if (sessionStorage.getItem("token")) {
      this.route.navigateByUrl(`/viewRecipe/${id}`)
    }
    else {
      Swal.fire({
        title: 'Error!',
        text: 'Plese Login',
        icon: 'error',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false
      });
    }
  }

}
