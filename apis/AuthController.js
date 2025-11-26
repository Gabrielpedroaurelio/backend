import Connection from '../config/connection.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const pool = Connection();
const SECRET_KEY = 'segredo_super_secreto'; // ⚠️ depois muda isso para variável de ambiente

// LOGIN
export async function login(req) {
  try {
    const { email, senha_hash } = req.body;

    const result = await pool.query(
      'SELECT * FROM usuario WHERE email=$1 LIMIT 1',
      [email]
    );

    if (result.rows.length === 0) {
      return { sucesso: false, mensagem: 'Usuário não encontrado' };
    }

    const usuario = result.rows[0];
    const senhaCorreta = await bcrypt.compare(senha_hash, usuario.senha_hash);

    if (!senhaCorreta) {
      return { sucesso: false, mensagem: 'Senha incorreta' };
    }

    // Gera token JWT
    const token = jwt.sign(
      { id_usuario: usuario.id_usuario, email: usuario.email },
      SECRET_KEY,
      { expiresIn: '2h' }
    );

    return {
      sucesso: true,
      mensagem: 'Login efetuado com sucesso!',
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nome_completo: usuario.nome_completo,
        email: usuario.email,
      },
    };
  } catch (erro) {
    return { sucesso: false, erro: erro.message };
  }
}

// LOGOUT
export async function logout() {
  return { sucesso: true, mensagem: 'Logout efetuado com sucesso' };
}
