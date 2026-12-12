import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';

export interface UserLogin {
    login: string;
    password: string;
}

@Service()
export class AuthService {



    httpClient = inject(HttpClient)
    router = inject(Router)

    getToken(): string | null {
        return sessionStorage.getItem('token');
    }

    login(login: any) {
        this.httpClient.post('http://localhost:3000/auth/login', login).subscribe((user: any) => {
            sessionStorage.setItem('userInfo', JSON.stringify(user))
            sessionStorage.setItem('token', user.accessToken)
            this.router.navigateByUrl('/admin-layout/admin')
        })
    }

    userInfo() {
        const userInfo = sessionStorage.getItem('userInfo')!;
        return JSON.parse(userInfo)
    }
}
