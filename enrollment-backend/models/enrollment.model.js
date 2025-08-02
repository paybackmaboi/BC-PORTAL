// models/enrollment.model.js
module.exports = (sequelize, Sequelize) => {
  const Enrollment = sequelize.define("enrollment", {
    enrollmentDate: {
      type: Sequelize.DATEONLY,
      defaultValue: Sequelize.NOW
    },
    status: {
      type: Sequelize.ENUM('Active', 'Completed', 'Withdrawn'),
      defaultValue: 'Active'
    },
    grade: {
      type: Sequelize.STRING
    }
    // Sequelize automatically adds `id`, `createdAt`, `updatedAt`
    // Foreign keys `studentId` and `courseId` will be added via associations
  });

  return Enrollment;
};