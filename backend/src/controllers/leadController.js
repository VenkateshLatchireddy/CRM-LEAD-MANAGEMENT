const { Lead, Activity, User } = require('../models');
const { getIO } = require('../config/socket');

exports.createLead = async (req, res) => {
  const { name, company, email, phone, owner_id } = req.body;
  const lead = await Lead.create({ name, company, email, phone, owner_id });
  // emit created
  try { getIO().emit('lead:created', lead); } catch(e){}
  res.status(201).json(lead);
};

exports.listLeads = async (req, res) => {
  const leads = await Lead.findAll();
  res.json(leads);
};

exports.getLead = async (req, res) => {
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Not found' });
  const activities = await Activity.findAll({ where: { lead_id: lead.id }, order: [['created_at','DESC']] });
  res.json({ lead, activities });
};

exports.updateLead = async (req, res) => {
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Not found' });
  await lead.update(req.body);
  try { getIO().emit('lead:updated', { id: lead.id, changes: req.body }); } catch(e){}
  res.json(lead);
};

exports.assignLead = async (req, res) => {
  const { ownerId } = req.body;
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Not found' });
  lead.owner_id = ownerId;
  await lead.save();
  try { getIO().emit('lead:assigned', { id: lead.id, ownerId }); } catch(e){}
  res.json(lead);
};
