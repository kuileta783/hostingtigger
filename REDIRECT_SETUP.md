# 重定向功能设置说明

## 功能概述

这个功能实现了类似原PHP脚本的重定向逻辑，适用于Vercel部署的Next.js应用。

## 文件结构

- `src/app/api/redirect/route.ts` - API路由处理重定向逻辑
- `src/app/landpage/page.tsx` - 着陆页面组件
- `src/data/campaigns.ts` - 活动配置数据

## 使用方法

### 1. 访问重定向链接

当用户访问以下链接时：
```
https://your-domain.com/redirect/3086755
```

系统会：
1. 检查 `mn` 参数是否为有效的活动ID
2. 如果是有效ID，自动提交POST请求到 `/api/redirect`
3. POST请求会将 `mn` 参数重复（变成 `30867553086755`）
4. 系统识别重复参数，执行重定向到对应的URL
5. **来路会显示为首页** `https://your-domain.com`

### 2. 配置活动

在 `src/data/campaigns.ts` 文件中配置活动ID和对应的重定向URL：

```typescript
export const campaigns: Record<string, string> = {
  '3086755': 'https://www.cloudways.com/en/?id=1992365',
  '3086756': 'https://www.example.com/offer2',
  // 添加更多活动...
};
```

### 3. 访问着陆页面

用户可以直接访问着陆页面：
```
https://your-domain.com/landpage
```

## 部署到Vercel

1. 确保所有文件都已提交到Git仓库
2. 在Vercel中连接你的GitHub仓库
3. 部署会自动完成

## 测试

1. 访问 `https://your-domain.com/redirect/3086755`
2. 应该会自动重定向到 `https://www.cloudways.com/en/?id=1992365`
3. 来路会显示为 `https://your-domain.com`（首页）
4. 访问 `https://your-domain.com/landpage` 查看着陆页面

## 注意事项

- 确保在 `campaigns.ts` 中正确配置了所有活动ID
- 重定向URL必须是完整的URL（包含协议）
- 系统会自动处理GET到POST的转换，无需手动操作
