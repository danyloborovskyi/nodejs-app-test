// import { Router } from 'express';
// import {
//   getStudents,
//   getStudentById,
//   createStudent,
//   deleteStudent,
//   updateStudent,
// } from '../controllers/studentsController.js';

// const router = Router();

// router.get('/students', getStudents);
// router.get('/students/:studentId', getStudentById);
// router.post('/students', createStudent);
// router.delete('/students/:studentId', deleteStudent);
// router.patch('/students/:studentId', updateStudent);

// export default router;

import { Router } from 'express';
import { celebrate } from 'celebrate';

import {
  getStudentById,
  deleteStudent,
  updateStudent,
  getStudents,
} from '../controllers/studentsController.js';
import {
  studentIdParamSchema,
  updateStudentSchema,
  getStudentsSchema,
} from '../validations/studentsValidation.js';

const router = Router();

router.get('/students', celebrate(getStudentsSchema), getStudents);

router.get(
  '/students/:studentId',
  celebrate(studentIdParamSchema),
  getStudentById,
);
router.delete(
  '/students/:studentId',
  celebrate(studentIdParamSchema),
  deleteStudent,
);

router.patch(
  '/students/:studentId',
  celebrate(updateStudentSchema),
  updateStudent,
);

export default router;
