const express = require('express');
const {
  getProjects,
  getProject,
  createProject,
  addMember
} = require('../controllers/projects');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router
  .route('/')
  .get(getProjects)
  .post(authorize('admin'), createProject);

router.route('/:id').get(getProject);

router.post('/:id/add-member', authorize('admin'), addMember);

module.exports = router;
