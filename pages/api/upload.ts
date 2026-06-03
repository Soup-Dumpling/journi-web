import { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import path from "path";

// Disable Next.js body parsing to allow formidable to handle the stream
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const uploadDir = path.join(process.cwd(), "public");

  const form = formidable({
    uploadDir,
    keepExtensions: true,
    filename: (name, ext, part) => {
      const original = part.originalFilename || "upload";
      const nameWithoutExt = original.replace(/\.[^/.]+$/, "");
      const words = nameWithoutExt.split(/[^a-z0-9]/i);
      const sanitisedFileName = words
        .filter(Boolean)
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join("_");
      return `${sanitisedFileName}${ext}`;
    },
  });

  return new Promise<void>((resolve) => {
    form.parse(req, (err, fields, files) => {
      if (err) {
        res.status(500).json({ error: "Error uploading the file" });
        resolve();
        return;
      }

      const file = Array.isArray(files.file) ? files.file[0] : files.file;

      if (!file) {
        res.status(400).json({ error: "No file uploaded" });
        resolve();
        return;
      }

      res.status(200).json({ fileName: file.newFilename });
      resolve();
    });
  });
}
