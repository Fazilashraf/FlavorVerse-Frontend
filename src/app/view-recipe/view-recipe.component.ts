import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-recipe',
  standalone: true,
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './view-recipe.component.html',
  styleUrl: './view-recipe.component.css'
})
export class ViewRecipeComponent implements OnInit {

  recipeId: any = ""
  recipe: any = {}
  relatedRecipeArray: any = []

  constructor(private ar: ActivatedRoute, private api: ApiService) { }

  ngOnInit(): void {
    this.ar.params.subscribe((res: any) => {
      console.log(res); // id:"67c0029c325f26a55e0ba02b"
      this.recipeId = res.id
      console.log(this.recipeId);
      this.viewARecipe()
    })
  }

  viewARecipe() {
    this.api.getARecipeAPI(this.recipeId).subscribe({
      next: (res: any) => {
        console.log(res);
        this.recipe = res
        this.relaterRecipe(res.cuisine)
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  relaterRecipe(cuisine: any) {
    this.api.getRelatedRecipeAPI(cuisine).subscribe({
      next: (res: any) => {
        console.log(res); //6 Items in Array
        this.relatedRecipeArray = res.filter((item: any) => item.name != this.recipe.name)
        console.log(this.relatedRecipeArray); // 5 Items in Array
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  toDownload() {
    this.api.addToDownloadAPI(this.recipeId, this.recipe).subscribe({
      next: (res: any) => {
        console.log(res);
        //Dwld as PDF
        this.generatePDF()
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  generatePDF() {
    const pdf = new jsPDF()
    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipe.name, 10, 10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`Cuisine : ${this.recipe.cuisine}`, 10, 20)
    pdf.text(`Servings : ${this.recipe.servings}`, 10, 25)
    pdf.text(`Mode of Cooking : ${this.recipe.difficulty}`, 10, 30)
    pdf.text(`Total Preparation Time : ${this.recipe.prepTimeMinutes} Minutes`, 10, 35)
    pdf.text(`Total Cooking Time : ${this.recipe.cookTimeMinutes} Minutes`, 10, 40)
    pdf.text(`Total Calorie Per Servings : ${this.recipe.caloriesPerServing}`, 10, 45)
    let head = [['Ingredients Needed', 'Cooking Instructions']]
    let body = []
    body.push([this.recipe.ingredients, this.recipe.instructions])
    autoTable(pdf, { head, body, startY: 50 })
    pdf.output('dataurlnewwindow')
    pdf.save('download-recipe.pdf')
  }

  savedRecipe() {
    this.api.addToSaveAPI(this.recipeId, this.recipe).subscribe({
      next: (res: any) => {
        console.log(res);
        Swal.fire({
          title: 'Success!',
          text: 'Recipe Saved Successfully',
          icon: 'success',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      },
      error: (err: any) => {
        console.log(err);
        alert(err.error)
      }
    })
  }

}
