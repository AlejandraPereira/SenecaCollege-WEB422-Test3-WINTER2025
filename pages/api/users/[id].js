import { users } from "../users"; // Import the users list

export default function handler(req, res) {
  // Extract the ID from the request query parameters
  const { id } = req.query;

  // Find the user in the list by converting the id to a number
  const user = users.find((u) => u.id === parseInt(id));

  // If the user is not found, return a 404 error response
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  // If the user exists, return the user data as a JSON response
  res.status(200).json(user);
}

/*This route handles dynamic by extracting the id from the request query 
(req.query.id) and searching for the corresponding user in an in-memory array 
imported from users.js. If a matching user is found, it returns their data as 
a JSON response; otherwise, it responds with a 404 Not Found error.
The users.find((u) => u.id === parseInt(id)) method is used to locate the user by converting
the id to an integer, ensuring proper comparison. If the user exists, their details are returned 
in JSON format; otherwise, an error message is sent.*/