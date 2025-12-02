import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import axios from 'axios';
import NodeCache from 'node-cache';
import yf from 'yahoo-finance2';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';

const cache = new NodeCache({ stdTTL: 60 });

app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

app.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

app.get('/api/news', async (req, res) => {
	try {
		const category = (req.query.category || 'technology').toString();
		const page = parseInt((req.query.page || '1').toString(), 10);
		const pageSize = parseInt((req.query.pageSize || '10').toString(), 10);
		const q = (req.query.q || '').toString();

		const cacheKey = `news:${category}:${page}:${pageSize}:${q}`;
		const cached = cache.get(cacheKey);
		if (cached) {
			return res.json(cached);
		}

		const apiKey = process.env.NEWSAPI_KEY;
		if (!apiKey) {
			return res.status(500).json({ error: 'NEWSAPI_KEY not configured' });
		}

		const url = 'https://newsapi.org/v2/top-headlines';
		const params = {
			category,
			language: 'en',
			page,
			pageSize,
			q: q || undefined,
		};

		const response = await axios.get(url, {
			params,
			headers: { 'X-Api-Key': apiKey },
		});

		const data = response.data;
		cache.set(cacheKey, data, 300);
		res.json(data);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Failed to fetch news' });
	}
});

app.get('/api/quotes', async (req, res) => {
	try {
		const symbolsParam = (req.query.symbols || '').toString();
		const symbols = symbolsParam
			? symbolsParam.split(',').map((s) => s.trim()).filter(Boolean)
			: ['AAPL', 'MSFT', 'NVDA', 'GOOGL', 'TSLA', 'BTC-USD', 'ETH-USD'];

		const cacheKey = `quotes:${symbols.sort().join(',')}`;
		const cached = cache.get(cacheKey);
		if (cached) {
			return res.json(cached);
		}

		const quotes = await yf.quote(symbols);
		cache.set(cacheKey, quotes, 15);
		res.json(quotes);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Failed to fetch quotes' });
	}
});

app.listen(port, () => {
	console.log(`API listening on http://localhost:${port}`);
});
