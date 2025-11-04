// app.js (cliente)
// Envia o formulário para /api/register (serverless) e atualiza a UI.

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const msg = document.getElementById('registerMsg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = 'Cadastrando...';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const json = await res.json();
      if (!res.ok) {
        msg.textContent = json.error || 'Erro ao cadastrar';
      } else {
        msg.textContent = 'Cadastro realizado com sucesso.';
        form.reset();
      }
    } catch (err) {
      console.error(err);
      msg.textContent = 'Erro de rede. Tente novamente.';
    }
  });
});
