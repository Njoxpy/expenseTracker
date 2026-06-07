- bcrypt's job: store passwords securely by hashing them.

- JWT's job: prove the user is logged in without querying the database on every request. The token is sent in the Authorization header and verified by middleware.