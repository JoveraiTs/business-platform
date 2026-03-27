const express = require('express');

const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/summary', authMiddleware, async (req, res) => {
  return res.json({
    stats: {
      leads: 12,
      activeProjects: 4,
      invoicesPending: 3,
      monthlyRevenue: 24500,
    },
    user: {
      name: req.user.name,
      role: req.user.role,
      email: req.user.email,
    },
  });
});

module.exports = router;
