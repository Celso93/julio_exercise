/*
Pré-requisitos:
Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). Adicione ao menos um dos usuarios como expirado sendo true.

Desafio:
Construa uma função de para realizar login. 
Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. 
A função deve dizer que as credenciais expiraram caso expirado for true. 
A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

Testes:
Escreva 4 testes: 
1) Sucesso, 
2) Credencial expirada, 
3) Usuario não encontrado
4) Senha incorreta para o usuário encontrado.

Exemplo:
fazerLogin('email@existente.com', 'senhaCerta123'); -> 'Login realizado com sucesso'
fazerLogin('credencial@expirada.com', 'senhaCerta123'); -> Renove suas credenciais
*/

const usuarios = [
    { id: 1, nome: "Julio", email: "email@existente.com", senha: "senhaCerta123", expirado: false },
    { id: 2, nome: "Roberto", email: "roberto@teste.com", senha: "senha123", expirado: false },
    { id: 3, nome: "Maria", email: "maria@teste.com", senha: "senha123", expirado: false },
    { id: 4, nome: "Ana", email: "credencial@expirada.com", senha: "senhaCerta123", expirado: true },
    { id: 5, nome: "Carlos", email: "carlos@teste.com", senha: "senha123", expirado: false }
];

export function fazerLogin(email, senha) {
    let userEmail = undefined;
    for (var i in usuarios) {
        if (usuarios[i].email === email) {
            userEmail = usuarios[i];
            break;
        }
    }

    if (!userEmail || userEmail.senha !== senha) {
        return 'Credenciais incorretas';
    }

    if (userEmail.expirado) {
        return 'Renove suas credenciais';
    }

    return 'Login realizado com sucesso';
}

console.log(fazerLogin('email@existente.com', 'senhaCerta123')); // Login realizado com sucesso
console.log(fazerLogin('email@existente.com', 'senhaCerta1234')); // Credenciais incorretas
console.log(fazerLogin('naoexiste@existente.com', 'senhaCerta1234')); // Usuario não encontrado
console.log(fazerLogin('credencial@expirada.com', 'senhaCerta123')); // Renove suas credenciais