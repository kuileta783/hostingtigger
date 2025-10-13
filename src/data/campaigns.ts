// 活动配置：活动ID和对应的重定向URL
export const campaigns: Record<string, string> = {
  '3086755': 'https://www.cloudways.com/en/?id=1992365',
  '3086756': 'https://www.example.com/offer2',
  '3086757': 'https://www.example.com/offer3',
  '3086758': 'https://www.example.com/offer4',
  '3086759': 'https://www.example.com/offer5',
};

// 验证活动ID是否有效
export function isValidCampaignId(mn: string): boolean {
  return campaigns.hasOwnProperty(mn);
}

// 获取重定向URL（用于重复的活动ID）
export function getRedirectUrl(mn: string): string | null {
  for (const [id, url] of Object.entries(campaigns)) {
    if (mn === (id + id)) {
      return url;
    }
  }
  return null;
}
