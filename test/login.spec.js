import { fazerLogin } from '../src/login.js';
import assert from 'node:assert';

/*
Testes:
Escreva 4 testes: 
1) Sucesso, 
2) Credencial expirada, 
3) Usuario não encontrado
4) Senha incorreta para o usuário encontrado.
*/

describe('Login', () => {
    it('Sucesso', () => {
        const usuarioValido = "email@existente.com";
        const senhaValida = "senhaCerta123";

        const resultado = fazerLogin(usuarioValido, senhaValida);

        assert.strictEqual(resultado, 'Login realizado com sucesso');
    })

    it('Credenciais expirada', () => {
        const usuarioExpirado = "credencial@expirada.com";
        const senhaValida = "senhaCerta123";

        const resultado = fazerLogin(usuarioExpirado, senhaValida);

        assert.strictEqual(resultado, 'Renove suas credenciais');
    })

    it('Credenciais incorretas - Usuario não encontrado', () => {
        const usuarioInexistente = "usuarioInexistente@inexistente.com";
        const senhaValida = "senhaCerta123";
      
        const resultado = fazerLogin(usuarioInexistente, senhaValida);

        assert.strictEqual(resultado, 'Credenciais incorretas');
    })

    it('Senha incorreta para o usuário encontrado', () => {
        const usuarioValido = "email@existente.com";
        const senhaIncorreta = "senhaErrada123";

        const resultado = fazerLogin(usuarioValido, senhaIncorreta);

        assert.strictEqual(resultado, 'Credenciais incorretas');
    })
})