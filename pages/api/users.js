

/*The in-memory array acts like a database by temporarily storing user data 
while the server is running. It allows quick access and manipulation but 
unlike a real database, the data is lost when the server restarts*/

export const users = [
    {id:1, name: "Alejandra"},
    {id:2, name: "Betty"},
    {id:3, name: "Jhonny"}
];

// The handler function for API requests
export default function handler(req, res) {
    // Handling GET requests
    if (req.method === "GET") {
        res.status(200).json({ users });  // Sends the array of users as a response

    // Handling POST requests
    } else if (req.method === "POST") {
        const { name } = req.body;  // Extracts the 'name' property from the request body

        // if the 'name' field is not provided a 400 error
        if (!name) {
            return res.status(400).json({ error: "Name is required" });
        }
        
        // Create a new user with the next available ID
        const newUser = { id: users.length + 1, name };

        // Add the new user to the in-memory array
        users.push(newUser);
        
        return res.status(201).json(newUser);
    // If the request method is not GET or POST, returns a 405 Method Not Allowed error
    } else {
        return res.status(405).json({ error: "Method Not Allowed" });
    }
}
