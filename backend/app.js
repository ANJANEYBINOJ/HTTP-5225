require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const adminRoutes = require('./routes/admin');
const cors = require('cors');

const app = express();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


app.use(cors({ origin: '*' }));
app.use(express.json());

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/admin', adminRoutes);

const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Contact = require('./models/Contact');

app.get('/api/projects', async (_req, res) => res.json(await Project.find()));

app.post('/api/projects', async (req, res) => {
  const created = await Project.create(req.body); // {title, description, link, screenshot?, languages?:[]}
  res.status(201).json(created);
});

app.put('/api/projects/:id', async (req, res) => {
  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/api/projects/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

// --- Skills ---
app.get('/api/skills', async (_req, res) => res.json(await Skill.find()));

app.post('/api/skills', async (req, res) => {
  const created = await Skill.create(req.body); // {name, level}
  res.status(201).json(created);
});

app.put('/api/skills/:id', async (req, res) => {
  const updated = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/api/skills/:id', async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.status(204).end();
});


app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (!email || !message) {
      return res.status(400).json({ error: 'Email and message are required.' });
    }

    const doc = await Contact.create({ name, email, message });
    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save contact message.' });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));