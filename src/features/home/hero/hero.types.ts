import type { HouseModel } from "@/core/domain/house-models/houseModels.types";

export type HeroSlide = Pick<HouseModel, "slug" | "title"> & {
  heroImgURL: string | null;
};
