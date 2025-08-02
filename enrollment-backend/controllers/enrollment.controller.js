// controllers/enrollment.controller.js
const db = require("../models");
const Enrollment = db.enrollment;
const Student = db.student;
const Course = db.course;
const Op = db.Sequelize.Op;

// Create and Save a new Enrollment
exports.create = (req, res) => {
  // Validate request
  if (!req.body.studentId || !req.body.courseId) {
    res.status(400).send({
      message: "Student ID and Course ID are required!"
    });
    return;
  }

  // Create an Enrollment
  const enrollment = {
    studentId: req.body.studentId,
    courseId: req.body.courseId,
    status: req.body.status || 'Active',
    grade: req.body.grade || null
    // enrollmentDate will be set by default
  };

  // Save Enrollment in the database
  Enrollment.create(enrollment)
    .then(data => {
      // Fetch the created enrollment with associated student and course names
      return Enrollment.findByPk(data.id, {
        include: [
          { model: Student, as: 'student', attributes: ['firstName', 'lastName'] },
          { model: Course, as: 'course', attributes: ['courseName', 'courseCode'] }
        ]
      });
    })
    .then(dataWithNames => {
      res.send(dataWithNames);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Enrollment."
      });
    });
};

// Retrieve all Enrollments from the database.
exports.findAll = (req, res) => {
    // Include associated Student and Course data for display names
    Enrollment.findAll({
        include: [
            {
                model: Student,
                as: 'student',
                attributes: ['id', 'firstName', 'lastName'] // Include ID for frontend matching
            },
            {
                model: Course,
                as: 'course',
                attributes: ['id', 'courseCode', 'courseName']
            }
        ],
        order: [['id', 'ASC']]
    })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving enrollments."
      });
    });
};

// Find a single Enrollment with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Enrollment.findByPk(id, {
      include: [
          { model: Student, as: 'student' },
          { model: Course, as: 'course' }
      ]
  })
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Enrollment with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Enrollment with id=" + id
      });
    });
};

// Update an Enrollment by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Enrollment.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        // Fetch the updated enrollment with associated names
        return Enrollment.findByPk(id, {
            include: [
                { model: Student, as: 'student', attributes: ['firstName', 'lastName'] },
                { model: Course, as: 'course', attributes: ['courseName', 'courseCode'] }
            ]
        });
      } else {
        res.status(404).send({
          message: `Cannot update Enrollment with id=${id}. Maybe Enrollment was not found!`
        });
        return null;
      }
    })
    .then(dataWithNames => {
        if(dataWithNames) {
            res.send(dataWithNames);
        }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Enrollment with id=" + id
      });
    });
};

// Delete an Enrollment with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Enrollment.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Enrollment was deleted successfully!"
        });
      } else {
        res.status(404).send({
          message: `Cannot delete Enrollment with id=${id}. Maybe Enrollment was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Enrollment with id=" + id
      });
    });
};