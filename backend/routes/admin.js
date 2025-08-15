
const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Skill = require('../models/Skill');

router.get('/', (req, res) => {
  res.render('index');
});

router.get('/projects', async (req, res) => {
  const projects = await Project.find();
  res.render('projects', { projects });
});
router.post('/projects', async (req, res) => {
  await Project.create(req.body);
  res.redirect('/admin/projects');
});
router.get('/projects/delete/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.redirect('/admin/projects');
});

router.get('/skills', async (req, res) => {
  const skills = await Skill.find();
  res.render('skills', { skills });
});
router.post('/skills', async (req, res) => {
  await Skill.create(req.body);
  res.redirect('/admin/skills');
});
router.get('/skills/delete/:id', async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.redirect('/admin/skills');
});

module.exports = router;
