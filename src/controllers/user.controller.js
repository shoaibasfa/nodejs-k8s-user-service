const userService = require('../services/user.service');

exports.createUser = (req, res) => {
  const user = userService.createUser(req.body);
  res.status(201).json(user);
};

exports.getUsers = (req, res) => {
  const users = userService.getUsers();
  res.status(200).json(users);
};

