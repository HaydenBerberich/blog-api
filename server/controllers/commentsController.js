import { prisma } from "../lib/primsa.js";

export async function postAdd(req, res) {
  const comment = await prisma.comment.create({
    data: {
      postId: Number(req.params.postId),
      text: req.body.text,
      userId: req.user.id,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });

  res.status(201).json(comment);
}

export async function getComments(req, res) {
  const comments = await prisma.comment.findMany({
    where: {
      postId: Number(req.params.postId),
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });

  res.status(200).json(comments);
}

export async function getComment(req, res) {
  const comment = await prisma.comment.findUnique({
    where: {
      postId: Number(req.params.postId),
      id: Number(req.params.id),
    },
  });

  res.status(200).json(comment);
}

export async function editComment(req, res) {
  const currComment = await prisma.comment.findUnique({
    where: {
      id: Number(req.params.id),
    },
  });

  if (!currComment) {
    return res.status(404).json({
      message: "Comment not found",
    });
  }

  if (currComment.userId !== req.user.id && !req.user.author) {
    return res.status(400).json({
      message: "You do not own this post.",
    });
  }

  const comment = await prisma.comment.update({
    where: {
      id: Number(req.params.id),
    },
    data: {
      text: req.body.text,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });

  res.status(200).json(comment);
}

export async function deleteComment(req, res) {
  const currComment = await prisma.comment.findUnique({
    where: {
      id: Number(req.params.id),
    },
  });

  if (!currComment) {
    return res.status(404).json({
      message: "Comment not found",
    });
  }

  if (currComment.userId !== req.user.id && !req.user.author) {
    return res.status(400).json({
      message: "You do not own this post.",
    });
  }

  await prisma.comment.delete({
    where: {
      id: currComment.id,
    },
  });

  res.status(200).send();
}
