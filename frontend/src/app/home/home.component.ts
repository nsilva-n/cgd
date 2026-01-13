import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService, Card, TransactionService } from '@shared/api';
import { loginService } from '@shared/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  imports: [RouterModule, CommonModule, FormsModule],
})
export class HomeComponent {
  // injectors
  private loginService: loginService = inject(loginService);
  private transactionService: TransactionService = inject(TransactionService);
  private router: Router = inject(Router);

  user = this.loginService.loggedUser();

  // Form fields
  bankCards: Card[] = [];
  selectedCard: string = '';
  initialDate: string = '';
  endDate: string = '';

  searchResults: any[] = [];
  loading: boolean = false;

  logout() {
    this.loginService.logout()
      .subscribe(() => {
        this.router.navigate(['login']);
      })
  }

  onSearch() {
    if (!this.selectedCard || !this.initialDate || !this.endDate) return;
    
    // TODO - implement a fetch of transactions
  }
}
