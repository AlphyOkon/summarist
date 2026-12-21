
export default function handler(req, res) {
  res.status(200).json({
    status: "success",
    message: "Summarist backend is running!",
  });
}
