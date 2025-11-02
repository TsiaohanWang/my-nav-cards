const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const url = require('url');

const app = express();
const PORT = 3000; // 你可以自定义端口

const cache = new Map();

app.get('/api/favicon', async (req, res) => {
  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).send({ error: 'URL parameter is required' });
  }

  // 检查缓存
  if (cache.has(targetUrl)) {
    return res.redirect(cache.get(targetUrl));
  }

  try {
    const { data: html } = await axios.get(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    const $ = cheerio.load(html);

    let iconUrl = $('link[rel="icon"]').attr('href') || $('link[rel="shortcut icon"]').attr('href');

    if (iconUrl) {
      iconUrl = new url.URL(iconUrl, targetUrl).toString();
    } else {
      iconUrl = new url.URL('/favicon.ico', targetUrl).toString();
    }

    cache.set(targetUrl, iconUrl);
    res.redirect(iconUrl);

  } catch (error) {
    res.status(404).send({ error: 'Favicon not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Favicon service running on http://localhost:${PORT}`);
});