import { prisma } from "../lib/primsa.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function postSignUp(req, res) {
  const { username, password } = req.body;

  const user = await prisma.user.create({
    data: {
      username,
      password: await bcrypt.hash(password, 10),
    },
  });

  res.status(201).json(user);
}

export async function postLogin(req, res) {
  const { username, password } = req.body;

  const user = await prisma.user.findUnique({
    where: {
      username,
    },
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

  res.status(200).json({
    message: "Login successful",
    token,
  });
}

export async function adminLogin(req, res) {
  const { username, password } = req.body;

  const user = await prisma.user.findUnique({
    where: {
      username,
    },
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  if (!user.author) {
    return res.status(403).json({
      message: "Author access required",
    });
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

  res.status(200).json({
    message: "Login successful",
    token,
  });
}

export async function getCurrentUser(req, res) {
  res.status(200).json({
    id: req.user.id,
    username: req.user.username,
    author: req.user.author,
  });
}
