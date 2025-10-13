import { NextRequest, NextResponse } from 'next/server';
import { isValidCampaignId, getRedirectUrl } from '@/data/campaigns';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const mn = formData.get('mn') as string;

  if (!mn) {
    return NextResponse.json({ error: 'Missing mn parameter' }, { status: 400 });
  }

  // 检查是否是重复的活动ID（用于重定向）
  const redirectUrl = getRedirectUrl(mn);
  if (redirectUrl) {
    // 直接重定向到目标URL
    return NextResponse.redirect(redirectUrl, 302);
  }

  // 无效的mn参数，返回错误
  return NextResponse.json({ error: 'Invalid campaign ID' }, { status: 400 });
}