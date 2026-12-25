// Keep asset requests on Lovable's published host, including on external deployments.
export function portfolioAssetUrl(path: string): string {
  return new URL(path, "https://janhavi-pimplikar-portfolio.lovable.app").href;
}