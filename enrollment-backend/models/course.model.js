// models/course.model.js
module.exports = (sequelize, Sequelize) => {
  const Course = sequelize.define("course", {
    courseCode: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    courseName: {
      type: Sequelize.STRING,
      allowNull: false
    },
    credits: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    instructor: {
      type: Sequelize.STRING
    },
    schedule: {
      type: Sequelize.STRING
    }
    // Sequelize automatically adds `id`, `createdAt`, `updatedAt`
  });

  return Course;
};