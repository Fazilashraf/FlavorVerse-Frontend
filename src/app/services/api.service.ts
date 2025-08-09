import { HttpClient, HttpHeaderResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  server_url = 'https://flavorverse-backend.onrender.com'

  constructor(private http: HttpClient) { }

  // Get ALLRecipes - 'http://localhost:3000/allRecipes'
  getAllRecipeAPI() {
    return this.http.get(`${this.server_url}/allRecipes`)
  }

  // Get ALLRecipes - 'http://localhost:3000/addTestimony'
  addTestimonyAPI(reqBody: any) {
    return this.http.post(`${this.server_url}/addTestimony`, reqBody)
  }

  // Register - 'http://localhost:3000/register'
  registerAPI(reqBody: any) {
    return this.http.post(`${this.server_url}/register`, reqBody)
  }

  // Login - 'http://localhost:3000/login'
  loginAPI(reqBody: any) {
    return this.http.post(`${this.server_url}/login`, reqBody)
  }

  appendToken() {
    let headers = new HttpHeaders()
    const token = sessionStorage.getItem("token")
    console.log(token);
    if (token) {
      headers = headers.append("Authorization", `Bearer ${token}`)
    }
    return { headers }
  }

  // Get ALLRecipes - 'http://localhost:3000/getARecipe/34567890'
  getARecipeAPI(id: any) {
    return this.http.get(`${this.server_url}/getARecipe/${id}`, this.appendToken())
  }

  // Get RelatedRecipes - 'http://localhost:3000/relatedRecipe'
  getRelatedRecipeAPI(cuisine: any) {
    return this.http.get(`${this.server_url}/relatedRecipe?cuisine=${cuisine}`, this.appendToken())
  }

  // Add To Download - 'http://localhost:3000/addToDownload/12'
  addToDownloadAPI(id: any, reqBody: any) {
    return this.http.post(`${this.server_url}/addToDownload/${id}`, reqBody, this.appendToken())
  }

  // Add To Save - 'http://localhost:3000/addToSave/12'
  addToSaveAPI(id: any, reqBody: any) {
    return this.http.post(`${this.server_url}/addToSave/${id}`, reqBody, this.appendToken())
  }

  // Get Saved Recipes - 'http://localhost:3000/savedRecipes'
  getSavedRecipeAPI() {
    return this.http.get(`${this.server_url}/SavedRecipes`, this.appendToken())
  }

  // Get Saved Recipes - 'http://localhost:3000/deleteSavedRecipe/3567890'
  deleteSavedRecipeAPI(id: any) {
    return this.http.delete(`${this.server_url}/deleteSavedRecipe/${id}`, this.appendToken())
  }

  // Get All Download List - 'http://localhost:3000/allDownloadList'
  getAllDownloadListAPI() {
    return this.http.get(`${this.server_url}/allDownloadList`)
  }

  // Get All Users List - 'http://localhost:3000/allUserList'
  getAllUserListAPI() {
    return this.http.get(`${this.server_url}/allUserList`)
  }

  // Get All Users List - 'http://localhost:3000/allUserList'
  getAllTestimonyListAPI() {
    return this.http.get(`${this.server_url}/allTestimonyList`)
  }

  // Update Testimony - 'http://localhost:3000/updateTestimony'
  getApprovedTestimonyAPI(id: any, status: string) {
    return this.http.get(`${this.server_url}/updateTestimony/${id}?status=${status}`)
  }

  // Get ALLRecipes - 'http://localhost:3000/addRecipe'
  AddRecipeAPI(reqBody: any) {
    return this.http.post(`${this.server_url}/addRecipe`, reqBody)
  }

  // Update Recipes - 'http://localhost:3000/updateRecipe/:id'
  updateRecipeAPI(id: string, reqBody: any) {
    return this.http.put(`${this.server_url}/updateRecipe/${id}`, reqBody)
  }

  isLoggedIn$ = new BehaviorSubject<boolean>(!!sessionStorage.getItem("token"));

  logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    this.isLoggedIn$.next(false);
  }

  loginSuccess() {
    this.isLoggedIn$.next(true);
  }
}
