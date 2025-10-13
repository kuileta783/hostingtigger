import { NextRequest, NextResponse } from 'next/server';
import { isValidCampaignId, getRedirectUrl } from '@/data/campaigns';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mn = searchParams.get('mn');

  if (!mn) {
    return NextResponse.json({ error: 'Missing mn parameter' }, { status: 400 });
  }

  // 检查是否是有效的活动ID
  if (isValidCampaignId(mn)) {
    // 返回表单HTML，用于将GET转换为POST并重复mn参数
    const doubled_mn = mn + mn;
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="robots" content="noindex, nofollow">
</head>
<body>
    <form action="/api/redirect" method="post" id="form1">
        <input type="hidden" name="mn" value="${doubled_mn}">
    </form>
    <script>
        document.getElementById('form1').submit();
    </script>
</body>
</html>`;

    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html',
      },
    });
  }

  // 检查是否是重复的活动ID（用于重定向）
  const redirectUrl = getRedirectUrl(mn);
  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 302);
  }

  // 无效的mn参数，返回错误
  return NextResponse.json({ error: 'Invalid campaign ID' }, { status: 400 });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const mn = formData.get('mn') as string;

  if (!mn) {
    return NextResponse.json({ error: 'Missing mn parameter' }, { status: 400 });
  }

  // 检查是否是重复的活动ID（用于重定向）
  const redirectUrl = getRedirectUrl(mn);
  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 302);
  }

  // 无效的mn参数，返回错误
  return NextResponse.json({ error: 'Invalid campaign ID' }, { status: 400 });
}