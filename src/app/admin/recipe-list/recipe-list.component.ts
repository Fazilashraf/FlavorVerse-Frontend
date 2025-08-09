import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent implements OnInit{

  recipeList:any=[]
  p: number = 1;
  searchKey:string=""

  constructor(private api:ApiService){}

  ngOnInit(): void {
    this.allRecipes()
  }

  allRecipes(){
    this.api.getAllRecipeAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.recipeList=res
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

}
