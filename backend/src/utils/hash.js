const bcrypt = require('bcrypt');

async function hash(pwd) {
  return bcrypt.hash(pwd, 10);
}
async function compare(pwd, hash) {
  return bcrypt.compare(pwd, hash);
}
module.exports = { hash, compare };
