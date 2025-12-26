const express = require('express');
const router = express.Router();
const Academic = require('../models/Academic');


/* GET all academics */
router.get('/', async (req, res) => {
  try {
    const academics = await Academic.find();
    res.status(200).json(academics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* CREATE academic */
router.post('/', async (req, res) => {
  try {
    const academic = new Academic({
      title: req.body.title,
      department: req.body.department,
      year: req.body.year,
      subjects: Array.isArray(req.body.subjects)
        ? req.body.subjects
        : []
    });

    const saved = await academic.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* UPDATE academic (✅ SUBJECT UPDATE WORKS HERE) */
router.put('/:id', async (req, res) => {
  try {
    const updatedAcademic = await Academic.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        department: req.body.department,
        year: req.body.year,
        subjects: Array.isArray(req.body.subjects)
          ? req.body.subjects
          : []
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedAcademic) {
      return res.status(404).json({ message: 'Academic not found' });
    }

    res.status(200).json(updatedAcademic);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* DELETE academic */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Academic.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Academic not found' });
    }

    res.status(200).json({ message: 'Academic deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

