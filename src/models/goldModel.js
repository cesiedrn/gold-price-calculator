export const goldModel = {
  base24kPrice: 9886.96,

  purities: {
    "24K": 1.0,
    "23K": 0.96,
    "22K": 0.92,
    "21K": 0.88,
    "18K": 0.75,
    "14K": 0.58,
    "10K": 0.42
  },

  getRate(purity) {
    return this.base24kPrice * this.purities[purity];
  }
};
