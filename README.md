Testing Process

GET Requests:

I tested the /api/users and /api/users/[id] endpoints by making GET requests using Insomnia and confirming that the response matches the expected user data.

POST Request:

I tested the POST endpoint by sending a request to add a new user via Insomnia. The user data was successfully added to the in-memory array and could be retrieved via a GET request.

Error Handling:

I tested for invalid user IDs by making GET requests with non-existing user IDs and verified that the API responded with a 404 error and an appropriate error message.

I also tested the POST request without providing a name to ensure the API responded with a 400 error.

Challenges: 

Since the project uses in-memory storage (a simple array), any user added via a POST request will be lost when the server restarts. The data resets to its initial state, so testing POST requests becomes tricky as users need to be re-added after each restart