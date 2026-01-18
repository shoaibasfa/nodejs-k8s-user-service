const users = [];

exports.createUser = (data) => {
  const user = {
    id: users.length + 1,
    name: data.name,
    email: data.email
  };

  users.push(user);
  return user;
};

exports.getUsers = () => {
  return users;
};

