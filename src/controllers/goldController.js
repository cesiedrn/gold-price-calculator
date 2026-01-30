import { goldModel } from "../models/goldModel";

export const goldController = {
  calculate(purity, grams, makingCharge) {
    const ratePerGram = goldModel.getRate(purity);
    const goldCost = ratePerGram * grams;
    const subtotal = goldCost + makingCharge;
    const vat = subtotal * 0.12;

    return {
      ratePerGram,
      goldCost,
      vat,
      total: subtotal + vat
    };
  }
};
