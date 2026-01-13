import { Injectable, inject, signal } from "@angular/core";
import { delay, Observable, of } from "rxjs";
import { ApiService } from "./api.service";
import { User } from "./models/User";

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  // injectors
  private apiService: ApiService = inject(ApiService);

  fetchCards() {
    // uncomment to implement service call
    return this.apiService.post('<place your endpoint here>', { })
  }

  fetchTransactions(cardId: string, dateIni: string, dateEnd: string) {
    // uncomment to implement service call
    return this.apiService.post('<place your endpoint here>', { })
  }
}