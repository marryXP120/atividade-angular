import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private apiUrl = 'http://localhost:3000/produtos';

  constructor(private http: HttpClient) { }

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  adicionar(produto: any) {
    return this.http.post(this.apiUrl, produto);
  }

  excluir(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // 👇 AQUI FICA O ATUALIZAR
  atualizar(id: number, produto: any) {
    return this.http.put(`${this.apiUrl}/${id}`, produto);
  }
}