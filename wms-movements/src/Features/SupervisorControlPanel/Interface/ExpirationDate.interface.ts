export default interface IExpirationDate {
  date: string;
  count: number;
  onHoldPalletCount?: number;
  isNonConforming: boolean;
  multiplier?: number;
}
