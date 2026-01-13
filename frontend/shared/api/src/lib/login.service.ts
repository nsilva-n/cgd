import { Injectable, inject, signal } from "@angular/core";
import { delay, Observable, of } from "rxjs";
import { ApiService } from "./api.service";
import { User } from "./models/User";

@Injectable({
  providedIn: 'root',
})
export class loginService {
  // injectors
  private apiService: ApiService = inject(ApiService);

  loggedUser = signal<User | undefined>(undefined);

  login(email: string, password: string): Observable<User> {
    return of({
      name: 'Jonhy',
      username: 'john'
    } as User)
    .pipe(
      delay(1500)
    );

    // uncomment to implement service call
    return this.apiService.post('<place your endpoint here>', { email, password })
      
  }

  logout() {
    this.loggedUser.set(undefined);
    
    return of({});

    // uncomment to implement service call
    return this.apiService.post('<place your endpoint here>', { })
      
  }

}