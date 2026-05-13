import express from 'express'
import cors from 'cors'
import accountRoutes from './routes/account.js'

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/accounts', accountRoutes);

app.listen(3001, () => console.log(' Server rodando na porta 3001'));