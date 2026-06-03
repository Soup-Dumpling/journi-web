import { NextApiRequest, NextApiResponse } from "next";
import { HeadphoneProvider } from "@server/providers/headphoneProvider";
import { withApiAuthHttpProvider } from "@hooks/withAuthHttpProvider";
import { HttpProviderError } from "@lib/httpProvider";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<void> {
  await withApiAuthHttpProvider(req, res, async ({ httpProvider }) => {
    if (req.method === "DELETE") {
      try {
        const { id } = req.query;
        if (!id) {
          return res.status(400).json({ message: "Missing Headphone Id" });
        }
        const headphoneProvider = new HeadphoneProvider(httpProvider);
        const result = await headphoneProvider.deleteHeadphone(id.toString());
        return res.status(200).json(result);
      } catch (error: unknown) {
        const err = error as HttpProviderError;
        if (err.status === 400) {
          res.status(400).json(err.data);
          return res.end();
        } else {
          res.status(500).end();
          return res.end();
        }
      }
    }
  });
}
