import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(allRecipes:any[],searchKey:string): any {
    let result:any=[]  //To Hold Search Recipe Content

    if(!allRecipes||searchKey==""){
      return allRecipes
    }
    else{
      result=allRecipes.filter((item:any)=>item.name.toLowerCase().trim().includes(searchKey.toLowerCase().trim()))
      return result
    }
  }

}
