import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, '../db/database.json');

// funções auxiliares
const readDB = () => {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
};

const writeDB = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

// listar contas
const getAccounts = (req, res) => {
  const db = readDB();

  res.json(db.accounts);
};

// criar conta
const createAccount = (req, res) => {
  const db = readDB();

  const newAccount = {
    id: Date.now(),
    ...req.body,
    balance: 0
  };

  db.accounts.push(newAccount);

  writeDB(db);

  res.status(201).json(newAccount);
};

// depósito
const deposit = (req, res) => {
  const db = readDB();

  const account = db.accounts.find(
    (a) => a.id === Number(req.params.id)
  );

  if (!account) {
    return res.status(404).json({
      error: 'Conta não encontrada'
    });
  }

  account.balance += Number(req.body.amount);

  writeDB(db);

  res.json(account);
};

// saque
const withdraw = (req, res) => {
  const db = readDB();

  const account = db.accounts.find(
    (a) => a.id === Number(req.params.id)
  );

  if (!account) {
    return res.status(404).json({
      error: 'Conta não encontrada'
    });
  }

  if (account.balance < Number(req.body.amount)) {
    return res.status(400).json({
      error: 'Saldo insuficiente'
    });
  }

  account.balance -= Number(req.body.amount);

  writeDB(db);

  res.json(account);
};

// exports ES Module
export {
  getAccounts,
  createAccount,
  deposit,
  withdraw
};
