import { Component, OnInit } from '@angular/core';
import { MdbDropdownModule } from 'mdb-angular-ui-kit/dropdown';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MdbDropdownModule, MdbRippleModule, MatMenuModule, MatButtonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  
  constructor(private router: Router, private api: ApiService) {}

  isLoggedIn: boolean = false;
  loggedUser: any = {};
  loggedUserName: string = "";
  subscription!: Subscription;

  ngOnInit(): void {
    // Subscribe to login state changes
    this.subscription = this.api.isLoggedIn$.subscribe((status) => {
      this.isLoggedIn = status;
      if (status) {
        this.loggedUser = JSON.parse(sessionStorage.getItem("user") || "{}");
        this.loggedUserName = this.loggedUser.username;
      } else {
        this.loggedUser = {};
        this.loggedUserName = "";
      }
    });
  }

  logout() {
    this.api.logout();
    this.router.navigate(['/login']);
  }

  // Clean up subscription
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
