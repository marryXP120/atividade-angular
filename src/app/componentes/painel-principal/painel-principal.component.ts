import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoService } from 'src/app/servicos/produto.service';

@Component({
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.component.html',
  styleUrls: ['./painel-principal.component.css']
})
export class PainelPrincipalComponent implements OnInit {

  produtos: any[] = [];

  constructor(
    private produtoService: ProdutoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.listarProdutos();
  }

  listarProdutos() {
    this.produtoService.listar().subscribe((dados) => {
      this.produtos = dados;
    });
  }

  excluir(id: number) {
    this.produtoService.excluir(id).subscribe(() => {
      this.produtos = this.produtos.filter(p => p.id !== id);
    });
  }

  editar(produto: any) {
    localStorage.setItem('produtoEditar', JSON.stringify(produto));
    window.location.href = '/cadastro';
  }
}