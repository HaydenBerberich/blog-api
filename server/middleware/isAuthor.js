export function isAuthor(req, res, next) {
  if (!req.user.author)
    return res.status(403).json({
      message: "Forbidden: Author access required",
    });

  next();
}
