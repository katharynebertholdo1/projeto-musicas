// api/fetchData.js - proxy para leitura do MongoDB Data API
export default async function handler(req, res) {
  try {
    const url = process.env.API_URL;
    const key = process.env.API_KEY;
    if (!url || !key) {
      return res.status(500).json({ error: 'API_URL ou API_KEY não configurados' });
    }

    const actionBody = {
      dataSource: process.env.MONGO_DATASOURCE || 'Cluster0',
      database: process.env.MONGO_DATABASE || 'appdb',
      collection: process.env.MONGO_COLLECTION || 'restaurantes',
      filter: {}
    };

    const r = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': key
      },
      body: JSON.stringify(actionBody)
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(502).send(text);
    }
    const json = await r.json();
    return res.status(200).json(json);
  } catch (err) {
    console.error('fetchData error', err);
    return res.status(500).json({ error: err.message });
  }
}
