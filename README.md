this is a simple spring boot application with jwt authorization and having two rest api's to register user and one to retrive user. 
I used postgreSql for backend . create database in postegreSql to use it in application properties. (you may use any database of your prefernece, also don't forget to change spring.datasource.url with your preferd DB name)
this project contains JWT based token authentication where a token is created with a newly created user and is checked in time of login.
jwtSecretkey in application properties is created from https://www.base64encode.org/.
