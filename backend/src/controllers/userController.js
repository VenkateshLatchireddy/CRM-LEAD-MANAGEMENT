const { User } = require('../models');
const { hash } = require('../utils/hash');

exports.createUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const password_hash = await hash(password);
  const user = await User.create({ name, email, password_hash, role });
  res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
};

exports.listUsers = async (req, res) => {
  const users = await User.findAll({ attributes: ['id','name','email','role'] });
  res.json(users);
};

exports.getUser = async (req, res) => {
  const user = await User.findByPk(req.params.id, { attributes: ['id','name','email','role'] });
  if (!user) return res.status(404).json({ message: 'Not found' });
  res.json(user);
};
