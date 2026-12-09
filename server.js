const app = require('./src/app'); // import the instance of server from app.js

app.listen(8080, () => {
    console.log('Server is running on port 8080');
})