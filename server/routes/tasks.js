const express = require('express');
const {
  getTasks,
  getProjectTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/tasks');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(authorize('admin'), createTask);

router.get('/:projectId', getProjectTasks);

router
  .route('/:id')
  .patch(updateTask)
  .delete(authorize('admin'), deleteTask);

module.exports = router;
