const { Activity } = require('../models');
const { getIO } = require('../config/socket');

exports.addActivity = async (req, res) => {
  const leadId = req.params.id;
  const { type, content } = req.body;
  const userId = req.user?.id || null;
  const activity = await Activity.create({ lead_id: leadId, user_id: userId, type, content });
  // emit to lead room
  try { getIO().to(`lead_${leadId}`).emit('lead:activity:new', activity); } catch(e){}
  res.status(201).json(activity);
};

exports.listActivities = async (req, res) => {
  const leadId = req.params.id;
  const activities = await Activity.findAll({ where: { lead_id: leadId }, order: [['created_at','DESC']] });
  res.json(activities);
};
