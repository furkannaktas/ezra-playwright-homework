import { readFileSync } from "fs";

/**
 * Interface defining the structure of price data
 */
interface PriceData {
  active: boolean;
  baseAmount: number;
  type: string;
  allowCoupons: boolean;
  couponDiscount: number;
}

/**
 * Class representing a price option for a product
 */
class Price {
  active: boolean;
  baseAmount: number;
  type: string;
  allowCoupons: boolean;
  couponDiscount: number;

  /**
   * Constructs a Price instance
   * @param priceData - Object containing price information
   */
  constructor({
    active,
    baseAmount,
    type,
    allowCoupons,
    couponDiscount,
  }: PriceData) {
    this.active = active;
    this.baseAmount = baseAmount;
    this.type = type;
    this.allowCoupons = allowCoupons;
    this.couponDiscount = couponDiscount;
  }
}

/**
 * Interface defining the structure of product data
 */
interface ProductData {
  available: boolean;
  productName: string;
  prices: PriceData[];
}

/**
 * Class representing a product
 */
class Product {
  available: boolean;
  productName: string;
  prices: Price[];

  /**
   * Constructs a Product instance
   * @param productData - Object containing product information
   */
  constructor({
    available,
    productName,
    prices,
  }: ProductData) {
    this.available = available;
    this.productName = productName;
    this.prices = prices.map((price) => new Price(price));
  }
}

/**
 * Exports a Product instance created from JSON data in a file
 */
export const productInfo = new Product(
  JSON.parse(readFileSync("./test-data/qa_data.json", "utf8"))
)