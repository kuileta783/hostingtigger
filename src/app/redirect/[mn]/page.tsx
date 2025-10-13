'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { isValidCampaignId, getRedirectUrl } from '@/data/campaigns';

export default function RedirectPage() {
  const params = useParams();
  const mn = params.mn as string;

  useEffect(() => {
    if (!mn) return;

    // 检查是否是有效的活动ID
    if (isValidCampaignId(mn)) {
      // 重复mn参数并提交POST请求
      const doubled_mn = mn + mn;
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = '/api/redirect';
      
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'mn';
      input.value = doubled_mn;
      
      form.appendChild(input);
      document.body.appendChild(form);
      form.submit();
    } else {
      // 检查是否是重复的活动ID（用于重定向）
      const redirectUrl = getRedirectUrl(mn);
      if (redirectUrl) {
        // 直接重定向，浏览器会保持原始referrer
        window.location.href = redirectUrl;
      }
    }
  }, [mn]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">正在跳转...</p>
      </div>
    </div>
  );
}
