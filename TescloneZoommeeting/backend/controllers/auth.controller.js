import jwt from "jsonwebtoken";

export const login = (req, res) => {
  const { email, password } = req.body;

  // For demo, allow any email/password, but in real app check DB
  if (email && password) {
    const token = jwt.sign({ email }, "SECRET_KEY", { expiresIn: "1h" });
    return res.json({ 
      token,
      user: { email, name: email.split('@')[0] } 
    });
  }

  return res.status(401).json({ message: "Invalid email or password" });
};

export const register = (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "All fields required" });
  }

  // In real app, save to DB
  // For demo, just accept
  res.json({ message: "User registered successfully" });
};
