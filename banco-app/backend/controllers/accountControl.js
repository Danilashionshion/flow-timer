import fs from 'fs'
import path from 'path';

const DB_PATH = path.join(__dirname, '../db/database.json');

const readDB = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
const writeDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

const getAccounts = (req, res) => {
  const db = readDB();
  res.json(db.accounts);
};

const createAccount = (req, res) => {
  const db = readDB();
  const newAccount = { id: Date.now(), ...req.body, balance: 0 };
  db.accounts.push(newAccount);
  writeDB(db);
  res.status(201).json(newAccount);
};

const deposit = (req, res) => {
  const db = readDB();
  const account = db.accounts.find(a => a.id === Number(req.params.id));
  if (!account) return res.status(404).json({ error: 'Conta não encontrada' });
  account.balance += req.body.amount;
  writeDB(db);
  res.json(account);
};

const withdraw = (req, res) => {
  const db = readDB();
  const account = db.accounts.find(a => a.id === Number(req.params.id));
  if (!account) return res.status(404).json({ error: 'Conta não encontrada' });
  if (account.balance < req.body.amount)
    return res.status(400).json({ error: 'Saldo insuficiente' });
  account.balance -= req.body.amount;
  writeDB(db);
  res.json(account);
};

export default( createAccount, getAccounts, deposit, withdraw );