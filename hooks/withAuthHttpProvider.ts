import HttpProvider from "../lib/httpProvider";
import {
  GetServerSidePropsContext,
  NextApiRequest,
  NextApiResponse,
} from "next";

interface AuthResult {
  httpProvider: HttpProvider;
  session: null;
}
type AuthCallBack<T> = (context: AuthResult) => Promise<T>;

export const withSsrAuthHttpProvider = async <T>(
  context: GetServerSidePropsContext,
  callback: AuthCallBack<T>,
): Promise<T> => {
  return callback({
    httpProvider: new HttpProvider(),
    session: null,
  });
};

export const withApiAuthHttpProvider = async <T>(
  req: NextApiRequest,
  res: NextApiResponse,
  callback: AuthCallBack<T>,
): Promise<T> => {
  return callback({
    httpProvider: new HttpProvider(),
    session: null,
  });
};
