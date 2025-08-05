🔹What is an API?
    API stands for Application Programming Interface.
    Think of an API as a waiter in a restaurant:
    You (the client) tell the waiter what food you want (send a request).
    The waiter takes that request to the kitchen (the server).
    The kitchen prepares your food and gives it to the waiter.
    The waiter brings it back to you (returns the response).

🔹 What is a REST API?
    REST stands for REpresentational State Transfer — a style or architecture for designing APIs.

    Key rules of REST:
    Stateless: Each API call is independent (no memory of past requests).
        Use HTTP Methods:
        GET: To retrieve data
        POST: To create new data
        PUT: To update data
        DELETE: To delete data
    Resources: Everything is treated as a resource, like /users, /products, /posts/1
    Data format: Usually uses JSON for request and response data.
    Use URIs: Unique URLs to access different resources

🔹What is a RESTful API?
    An API that follows the REST principles properly is called a RESTful API.
    REST: It's the architecture/style.
    RESTful API: An API designed using REST principles.




we are going to create the RESTFULL API's

// we create route for all methods 
// Also for BROWSER and any application (api)
// we perform the operations on the user data


1.GET /users  -LIST ALL users
  GET /api/users (api for other than browser)

2.GET /users/id  - LIST DATA OF THE USER WITH PARTICULAR id
  GET /api/users/id

3.POST /users  -CREATE A NEW USER

4.PATCH /users  - UPDATE THE  EXISTING USER

5. DELETE /users/id - DELETE THE USER WITH ID

