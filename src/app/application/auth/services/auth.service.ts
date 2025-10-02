import { computed, inject, Injectable, signal } from "@angular/core";
import { catchError, map, Observable, of, tap } from "rxjs";
import { environment } from "../../../../environment/environment.development";
import { loginRequest } from '../loginRequest';
import { AccessToken } from "../AccessToken";
import { HttpClient } from "@angular/common/http";



const baserUrl = environment.baseUrlConecctionString;
type AuthSatus = 'checking' | 'authenticated'|'not-authenticated';

@Injectable({providedIn:'root'})
export class AuthServiece{


  private _authStatus = signal<AuthSatus>('checking')
  private _accesstoken = signal<AccessToken | null>(null);
  private _token = signal<string | null>(null);
  private http = inject(HttpClient);


  public authStatus = computed<AuthSatus>(() => {
    if(this._authStatus() === 'checking') return 'checking';
    if(this._accesstoken()){
      return 'authenticated';
    }
    return 'not-authenticated';
  })

  public accessToken = computed(this._accesstoken);
  public token = computed(this._token);


//[httpost("login")]
  public login(request:loginRequest): Observable<boolean>{
    return this.http.post<AccessToken>(`${baserUrl}/auth/login`,{
      email: request.email,
      password: request.password
    }).pipe(
      tap(response => {
        this._accesstoken.set(response);
        this._authStatus.set('authenticated')
        this._token.set(response.accessToken);

        localStorage.setItem('accessToken',response.accessToken);
      }),
      map(() => true),
      catchError((error) =>{
        this._accesstoken.set(null);
        this._authStatus.set('not-authenticated');
        this._token.set(null);
        return of(false);
      } )
    );
  }

}

