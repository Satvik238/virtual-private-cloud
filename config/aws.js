const AWS = require('aws-sdk');

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: 'eu-central-1' // Frankfurt
});

const s3 = new AWS.S3();

module.exports = new AWS.S3();  
