// api/register.js
// Vercel serverless function: recebe {name, email, password} e insere na coleção 'usuarios' via MongoDB Data API
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Campos name, email e password são obrigatórios' });
    }

    if (password.length < 6) return res.status(400).json({ error: 'Senha muito curta (min 6 caracteres)' });

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const url = process.env.API_URL;
    const key = process.env.API_KEY;
    const dataSource = process.env.MONGO_DATASOURCE || 'Cluster0';
    const database = process.env.MONGO_DATABASE || 'appdb';
    const collection = process.env.MONGO_COLLECTION || 'usuarios';

    if (!url || !key) {
      return res.status(500).json({ error: 'API_URL ou API_KEY não configurados' });
    }

    const body = {
      dataSource,
      database,
      collection,
      document: {
        name,
        email,
        passwordHash: hash,
        createdAt: new Date()
      }
    };

    const r = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': key
      },
      body: JSON.stringify(body)
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(502).send(text);
    }

    const json = await r.json();
    return res.status(201).json({ success: true, result: json });
  } catch (err) {
    console.error('register error', err);
    return res.status(500).json({ error: err.message });
  }
}
