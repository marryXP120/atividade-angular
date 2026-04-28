import { Component } from '@angular/core';
import { ProdutoService } from 'src/app/servicos/produto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.component.html',
  styleUrls: ['./cadastro-produto.component.css']
})
export class CadastroProdutoComponent {

  produto: any = {
    nome: '',
    preco: null
  };

 constructor(
  private produtoService: ProdutoService,
  private router: Router
) {}

  salvar() {
  this.produtoService.adicionar(this.produto).subscribe(() => {
    alert('Produto cadastrado com sucesso!');
    this.router.navigate(['/painel']);
  });
}
}