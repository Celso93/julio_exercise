# Desafio

Este é um projeto simples em Node.js criado para exercitar a lógica de validação de login e escrita de testes automatizados utilizando o framework **Mocha**, além do **Mochawesome** para a geração de relatórios.

## Cenários de Teste

A aplicação possui uma função de login (`fazerLogin`) que valida credenciais de usuários baseando-se em uma base de dados simulada. Os seguintes cenários de testes foram cobertos:

1. **Sucesso**: Verifica se a mensagem `'Login realizado com sucesso'` é retornada quando são fornecidos um e-mail válido, senha correta e uma conta não expirada.
2. **Credencial expirada**: Verifica se a mensagem `'Renove suas credenciais'` é retornada ao tentar logar com um usuário que possua a propriedade `expirado` marcada como `true`.
3. **Usuário não encontrado**: Verifica se a mensagem `'Credenciais incorretas'` é retornada ao tentar logar com um e-mail que não existe cadastrado no sistema.
4. **Senha incorreta**: Verifica se a mensagem `'Credenciais incorretas'` é retornada quando o e-mail existe, mas a senha fornecida está incorreta para aquele usuário.

## Como executar os testes

Pré-requisito: Antes de rodar os testes, certifique-se de instalar as dependências do projeto executando o comando abaixo na raiz do projeto:

```bash
npm install
```

O arquivo `package.json` contém dois scripts criados para facilitar a execução dos nossos testes.

### Execução Padrão (Terminal)

Para rodar os testes e visualizar os resultados diretamente na saída do terminal, utilize o comando:

```bash
npm run test
```

### Execução com Relatório (Mochawesome)

Para rodar os testes e gerar um relatório detalhado e visual em formato HTML, utilize o comando:

```bash
npm run test:report
```

Após a execução deste comando, o Mocha criará uma pasta chamada `mochawesome-report/` na raiz do seu projeto. Basta abrir o arquivo `.html` gerado dentro dessa pasta utilizando o seu navegador de preferência para ver os resultados.