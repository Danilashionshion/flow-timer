import { Router } from 'express';
import { getAccounts, createAccount, deposit, withdraw } from '../controllers/accountControl.js'

const router = Router();

router.get('/', getAccounts);
router.post('/', createAccount);
router.put('/:id/deposit', deposit);
router.put('/:id/withdraw', withdraw);

module.exports = router;