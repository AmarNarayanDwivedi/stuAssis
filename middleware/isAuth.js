import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
    const cookieToken = req.cookies?.token;
    const header = req.headers.authorization || "";
    const bearerToken = header.startsWith("Bearer ")
      ? header.split(" ")[1]
      : null;

    const token = cookieToken || bearerToken;
    if (!token) return res.status(401).json({ message: "No token provided" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid/expired token" });
  }
};

export default isAuth;
