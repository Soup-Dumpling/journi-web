import HttpProvider from "@lib/httpProvider";
import { PagedResult } from "@models/shared/pagedResult";
import { GetHeadphonesDTO } from "@models/headphone/getHeadphones";
import { CreateHeadphoneDTO } from "@models/headphone/createHeadphone";
import { GetHeadphoneDTO } from "@models/headphone/getHeadphone";
import { UpdateHeadphoneDTO } from "@models/headphone/updateHeadphone";

export class HeadphoneProvider {
  constructor(private httpProvider: HttpProvider) {}

  async createHeadphone(model: CreateHeadphoneDTO) {
    const result = await this.httpProvider.post<CreateHeadphoneDTO, string>(
      `${process.env.CODING_CHALLENGE_API_URL}/api/headphones`,
      model,
    );
    return result;
  }

  async getHeadphones(
    pageSize: number,
    page: number,
    name: string | null,
    manufacturer: string | null,
    color: string | null,
    wireless: boolean | null,
    mic: boolean | null,
  ) {
    const pageNumber = ++page;
    const query = new URLSearchParams({
      page: pageNumber.toString(),
      pageSize: pageSize.toString(),
    });
    if (name) {
      query.set("name", name);
    }
    if (manufacturer) {
      query.set("manufacturer", manufacturer);
    }
    if (color) {
      query.set("color", color);
    }
    if (wireless !== null) {
      query.set("wireless", wireless.toString());
    }
    if (mic !== null) {
      query.set("mic", mic.toString());
    }
    const result = await this.httpProvider.get<PagedResult<GetHeadphonesDTO>>(
      `${process.env.CODING_CHALLENGE_API_URL}/api/headphones?${query.toString()}`,
    );
    return result;
  }

  async getHeadphone(id: string) {
    const result = await this.httpProvider.get<GetHeadphoneDTO>(
      `${process.env.CODING_CHALLENGE_API_URL}/api/headphones/${id}`,
    );
    return result;
  }

  async updateHeadphone(model: UpdateHeadphoneDTO) {
    await this.httpProvider.put<UpdateHeadphoneDTO>(
      `${process.env.CODING_CHALLENGE_API_URL}/api/headphones`,
      model,
    );
  }

  async deleteHeadphone(id: string) {
    await this.httpProvider.deleteWithoutRequest(
      `${process.env.CODING_CHALLENGE_API_URL}/api/headphones/${id}`,
    );
  }
}
