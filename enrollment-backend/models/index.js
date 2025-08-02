// models/index.js
const config = require("../config/db.config.js");
const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(
  config.DB,
  config.USER,
  config.PASSWORD,
  {
    host: config.HOST,
    dialect: config.dialect,
    operatorsAliases: false,

    pool: {
      max: config.pool.max,
      min: config.pool.min,
      acquire: config.pool.acquire,
      idle: config.pool.idle
    }
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.student = require("./student.model.js")(sequelize, Sequelize);
db.course = require("./course.model.js")(sequelize, Sequelize);
db.enrollment = require("./enrollment.model.js")(sequelize, Sequelize);

// Define associations
// A Student can have many Enrollments
db.student.hasMany(db.enrollment, {
  foreignKey: 'studentId',
  as: 'enrollments'
});
db.enrollment.belongsTo(db.student, {
  foreignKey: 'studentId',
  as: 'student'
});

// A Course can have many Enrollments
db.course.hasMany(db.enrollment, {
  foreignKey: 'courseId',
  as: 'enrollments'
});
db.enrollment.belongsTo(db.course, {
  foreignKey: 'courseId',
  as: 'course'
});

module.exports = db;