const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

let presentes = {};
let rsvps = {};

// Listar presentes reservados
app.get('/api/presentes', (req, res) => {
  res.json(presentes);
});

// Reservar presente
app.post('/api/presentes', (req, res) => {
  const { item, nome } = req.body;

  if (presentes[item]) {
    return res.status(400).json({ error: 'Já reservado' });
  }

  presentes[item] = nome || 'Anônimo';
  res.json({ success: true });
});

// Cancelar reserva
app.delete('/api/presentes', (req, res) => {
  const { item, nome } = req.body;

  if (!presentes[item]) {
    return res.status(404).json({ error: 'Presente não reservado' });
  }

  // Só quem reservou pode cancelar (comparação sem case sensitive)
  if (presentes[item].toLowerCase() !== (nome || '').toLowerCase()) {
    return res.status(403).json({ error: 'Nome não confere' });
  }

  delete presentes[item];
  res.json({ success: true });
});

// Confirmar presença
app.post('/api/rsvp', (req, res) => {
  const { nome, presenca } = req.body;

  if (!nome) {
    return res.status(400).json({ error: 'Nome obrigatório' });
  }

  rsvps[nome] = presenca;
  res.json({ success: true });
});

// Listar RSVPs
app.get('/api/rsvp', (req, res) => {
  res.json(rsvps);
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});