import { prisma } from "../lib/primsa.js";

export async function postCreate(req, res) {
  const { text, title } = req.body;

  const post = await prisma.post.create({
    data: {
      text,
      title,
      userId: req.user.id,
    },
  });

  res.status(201).json(post);
}

export async function getPost(req, res) {
  const post = await prisma.post.findUnique({
    where: {
      id: Number(req.params.id),
    },
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  });

  res.status(200).json(post);
}

export async function getPosts(req, res) {
  const posts = await prisma.post.findMany();

  res.status(200).json(posts);
}

export async function getPublishedPosts(req, res) {
  const posts = await prisma.post.findMany({
    where: {
      published: true,
    },
  });

  res.status(200).json(posts);
}

export async function postPublish(req, res) {
  const currPost = await prisma.post.findUnique({
    where: {
      id: Number(req.params.id),
    },
    select: {
      published: true,
    },
  });

  const post = await prisma.post.update({
    where: {
      id: Number(req.params.id),
    },
    data: {
      published: !currPost.published,
    },
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  });

  res.status(200).json(post);
}

export async function editPost(req, res) {
  const { text, title } = req.body;

  const post = await prisma.post.update({
    where: {
      id: Number(req.params.id),
    },
    data: {
      ...(title !== undefined && { title }),
      ...(text !== undefined && { text }),
    },
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  });

  res.status(200).json(post);
}

export async function deletePost(req, res) {
  const post = await prisma.post.findUnique({
    where: {
      id: Number(req.params.id),
    },
  });

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  if (post.userId !== req.user.id) {
    return res.status(403).json({
      message: "You don't own this post",
    });
  }

  await prisma.post.delete({
    where: {
      id: post.id,
    },
  });

  res.status(204).send();
}
