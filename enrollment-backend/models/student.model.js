// models/student.model.js
module.exports = (sequelize, Sequelize) => {
  const Student = sequelize.define("student", {
    firstName: {
      type: Sequelize.STRING,
      allowNull: false
    },
    lastName: {
      type: Sequelize.STRING,
      allowNull: false
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    phone: {
      type: Sequelize.STRING
    },
    dateOfBirth: {
      type: Sequelize.DATEONLY // Store date without time
    },
    enrollmentDate: {
      type: Sequelize.DATEONLY,
      defaultValue: Sequelize.NOW
    }
    // Sequelize automatically adds `id`, `createdAt`, `updatedAt`
  });

  return Student;
};