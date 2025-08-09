import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as Highcharts from 'highcharts';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  selected = new Date()

  Highcharts: typeof Highcharts = Highcharts;
  chartOptions = {};

  constructor(private router: Router, private api: ApiService) {
    this.chartOptions = {
      chart: {
        type: 'area'
      },
      title: {
        text: 'Analysis of Download Recipes based on Cuisine'
      },
      tooltip: {
        shared: true,
        headerFormat: '<span style="font-size:12px"><b>{point.key}</b></span>' +
          '<br>'
      },
      plotOptions: {
        series: {
          pointStart: 0
        },
        area: {
          stacking: 'normal',
          lineColor: '#666666',
          lineWidth: 1,
          marker: {
            lineWidth: 1,
            lineColor: '#666666'
          }
        }
      },
      series: [{
        name: 'Italian',
        data: [3,4]
      }, {
        name: 'Asian',
        data: [4,4]

      }, {
        name: 'Mexican',
        data: [7,2]
      }, {
        name: 'Indian',
        data: [3,2]

      }, {
        name: 'Japanese',
        data: [7,6]
      }]
    }
  }

  logout() {
    this.api.logout();
    this.router.navigate(['/login']);
  }

  recipeList:any=[]
  testimonyList:any=[]
  userList:any=[]
  downloadList:any=[]

  ngOnInit(): void {
    this.allRecipes()
    this.allTestimony()
    this.allUserList()
    this.getDownloadList()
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

  allTestimony(){
    this.api.getAllTestimonyListAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.testimonyList=res
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

  allUserList(){
    this.api.getAllUserListAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.userList=res
        console.log(this.userList);
        
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

  getDownloadList(){
    this.api.getAllDownloadListAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.downloadList=res
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }
}
