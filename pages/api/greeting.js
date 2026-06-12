// This is the API route located at /api/greeting

export default function handler(req, res) {
  // When a GET request is made to this endpoint, respond with a 200 status and a greeting message in JSON format
  res.status(200).json({ message: "Hello There!" });
}
