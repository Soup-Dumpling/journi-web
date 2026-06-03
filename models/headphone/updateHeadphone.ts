export interface UpdateHeadphoneDTO {
  id: string;
  name: string;
  description: string;
  manufacturer: string;
  price: number;
  imageFileName: string;
  color: string;
  type: string;
  batteryLife: string;
  noiseCancellationType: string;
  wireless: boolean;
  mic: boolean;
  weight: string;
  releaseDate: Date;
}
