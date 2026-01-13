import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, map, catchError, throwError } from "rxjs";

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http: HttpClient = inject(HttpClient);

  private apiUrl: string = '<place your api url host here>';

  /**
   * Performs a generic HTTP GET request.
   *
   * @template T The expected type of the response data.
   * @param {string} endpoint - The API endpoint to call (relative to the base URL).
   * @param {object} [params={}] - Optional query parameters to include in the request.
   * @param {object} [headers=undefined] - Optional headers to include in the request.
   * @returns {Observable<T>} An Observable that emits the response data of type `T`.
   * @throws Will throw an error if the HTTP request fails.
   */
  public get<T>(endpoint: string, params = {}, headers = undefined): Observable<T> {
    return this.http.get<T>(`${this.apiUrl}${endpoint}`, { params, headers: headers }).pipe(
      map((response: any) => response),
      catchError(error => throwError(() => error))
    );
  }

  /**
   * Performs an HTTP POST request.
   *
   * @template T The expected type of the response data.
   * @param {string} endpoint - The API endpoint to call (relative to the base URL).
   * @param {object} [body={}] - The request body to send with the POST request.
   * @param {object} [headers=undefined] - Optional headers to include in the request.
   * @returns {Observable<T>} An Observable that emits the response data of type `T`.
   * @throws Will throw an error if the HTTP request fails.
   */
  public post<T>(endpoint: string, body = {}, headers = undefined): Observable<T> {
    return this.http
      .post<T>(`${this.apiUrl}${endpoint}`, body, { headers })
      .pipe(catchError(error => throwError(() => error)));
  }
  
}