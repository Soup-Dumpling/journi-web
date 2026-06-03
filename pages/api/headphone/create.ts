import { NextApiRequest, NextApiResponse } from "next";
import { HeadphoneProvider } from "@server/providers/headphoneProvider";
import { withApiAuthHttpProvider } from "@hooks/withAuthHttpProvider";
import { CreateHeadphoneDTO } from "@models/headphone/createHeadphone";
import { HttpProviderError } from "@lib/httpProvider";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<void> {
  await withApiAuthHttpProvider(req, res, async ({ httpProvider }) => {
    if (req.method === "POST") {
      try {
        const body = req.body as CreateHeadphoneDTO;
        const taskProvider = new HeadphoneProvider(httpProvider);
        const result = await taskProvider.createHeadphone(body);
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
