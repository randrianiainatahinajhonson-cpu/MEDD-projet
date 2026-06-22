// backend/src/services/employeeService.js
const { Employee, LeaveBalance } = require('../models');
const { Op } = require('sequelize');

class EmployeeService {
  async findAll({ page = 1, limit = 10, offset = 0, search = '' }) {
    const where = {};
    if (search) {
      const searchTerm = `%${search}%`;
      where[Op.or] = [
        { im: { [Op.like]: searchTerm } },
        { full_name: { [Op.like]: searchTerm } },
        { fonction: { [Op.like]: searchTerm } },
        { direction: { [Op.like]: searchTerm } }
      ];
    }
    return await Employee.findAndCountAll({
      where,
      limit,
      offset,
      order: [['full_name', 'ASC']]
    });
  }

  async findById(id) {
    const employee = await Employee.findByPk(id);
    if (!employee) throw new Error('EMPLOYEE_NOT_FOUND');
    return employee;
  }

  async findByIM(im) {
    const employee = await Employee.findOne({ where: { im } });
    if (!employee) throw new Error('EMPLOYEE_NOT_FOUND');
    return employee;
  }

  async search(query) {
    const searchTerm = `%${query}%`;
    return await Employee.findAll({
      where: {
        [Op.or]: [
          { im: { [Op.like]: searchTerm } },
          { full_name: { [Op.like]: searchTerm } }
        ]
      },
      limit: 20,
      order: [['full_name', 'ASC']]
    });
  }

  async update(id, data) {
    const employee = await this.findById(id);
    await employee.update(data);
    return employee;
  }

  async delete(id) {
    const employee = await this.findById(id);
    await employee.destroy();
    return true;
  }

  normalize(employee) {
    return {
      id: employee.id,
      im: employee.im,
      full_name: employee.full_name,
      gender: employee.gender, // ✅ Ajouté
      corps: employee.corps,
      categorie: employee.categorie,
      grade: employee.grade,
      fonction: employee.fonction,
      direction: employee.direction,
      indice: employee.indice,
      date_entree: employee.date_entree,
      status: employee.status
    };
  }
}

module.exports = new EmployeeService();