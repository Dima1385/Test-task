const assertUsersArray = users => {
  if (!Array.isArray(users)) {
    throw new TypeError('Очікував масив користувачів.');
  }
};

const createBulkSetter = key => (users, value) => {
  assertUsersArray(users);

  users.forEach(user => {
    if (user && typeof user === 'object') {
      user[key] = value;
    }
  });
};

const setUserNames = createBulkSetter('name');
const applyDiscounts = createBulkSetter('discountCode');

const getUserEmails = users => {
  assertUsersArray(users);
  return users.reduce((emails, user) => {
    if (user && typeof user === 'object' && 'email' in user) {
      emails.push(user.email);
    }
    return emails;
  }, []);
};

const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' }
];

setUserNames(users, 'Charlie');
console.log('After setting new names:', users);

const emails = getUserEmails(users);
console.log('User emails:', emails);

applyDiscounts(users, 'DISCOUNT2023');
console.log('After applying discounts:', users);

