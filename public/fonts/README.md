# 字体文件说明

本目录用于存放 OG 图片生成所需的字体文件。

## 需要的字体文件

为了使动态 OG 图片在各个平台（微信、Line、Facebook）显示完美，需要以下字体文件：

### 1. Noto Sans TC（繁体中文）
- **文件名**: `NotoSansTC-Bold.ttf`
- **用途**: 繁体中文显示（台湾、香港用户）
- **下载地址**:
  - Google Fonts: https://fonts.google.com/noto/specimen/Noto+Sans+TC
  - GitHub Releases: https://github.com/googlefonts/noto-cjk/releases
  - 直接下载: https://github.com/googlefonts/noto-cjk/raw/main/Sans/OTF/TChinese/NotoSansTC-Bold.otf

### 2. Noto Sans SC（简体中文）
- **文件名**: `NotoSansSC-Bold.ttf`
- **用途**: 简体中文显示（大陆用户）
- **下载地址**:
  - Google Fonts: https://fonts.google.com/noto/specimen/Noto+Sans+SC
  - GitHub Releases: https://github.com/googlefonts/noto-cjk/releases
  - 直接下载: https://github.com/googlefonts/noto-cjk/raw/main/Sans/OTF/SimplifiedChinese/NotoSansSC-Bold.otf

### 3. Inter（英文）
- **文件名**: `Inter-Bold.ttf`
- **用途**: 英文显示
- **下载地址**:
  - Google Fonts: https://fonts.google.com/specimen/Inter
  - GitHub Releases: https://github.com/rsms/inter/releases
  - 直接下载: https://github.com/rsms/inter/raw/main/docs/assets/Inter-VariableFont_opsz,wght.ttf

## 快速安装

### 方法一：直接下载（推荐）

```bash
# 进入字体目录
cd public/fonts

# 下载 Noto Sans TC
curl -L -o NotoSansTC-Bold.ttf "https://github.com/googlefonts/noto-cjk/raw/main/Sans/OTF/TChinese/NotoSansTC-Bold.otf"

# 下载 Noto Sans SC
curl -L -o NotoSansSC-Bold.ttf "https://github.com/googlefonts/noto-cjk/raw/main/Sans/OTF/SimplifiedChinese/NotoSansSC-Bold.otf"

# 下载 Inter
curl -L -o Inter-Bold.ttf "https://github.com/rsms/inter/raw/main/docs/assets/Inter-VariableFont_opsz,wght.ttf"
```

### 方法二：使用 npm 包

```bash
npm install @fontsource/noto-sans-tc @fontsource/noto-sans-sc @fontsource/inter
```

然后更新 `lib/generateOgImage.ts` 中的字体加载路径：

```typescript
fonts: [
  {
    name: 'Noto Sans TC',
    data: await import('@fontsource/noto-sans-tc/files/noto-sans-tc-chinese-traditional-700-normal.woff2'),
    weight: 700,
    style: 'normal',
  },
  // ... 其他字体
]
```

### 方法三：手动下载

1. 访问 Google Fonts
2. 选择需要的字体
3. 下载 Bold 字重（700）
4. 将文件放置到本目录

## 字体文件大小参考

- Noto Sans TC: ~15-20 MB
- Noto Sans SC: ~15-20 MB
- Inter: ~200-500 KB

**注意**: 字体文件较大，可能影响首次构建时间。建议使用方法一的 OTF 文件，然后在构建时转换为 WOFF2 格式以减小文件大小。

## 验证字体是否正确安装

运行以下命令检查字体文件：

```bash
ls -lh public/fonts/
```

应该看到：
```
NotoSansTC-Bold.ttf
NotoSansSC-Bold.ttf
Inter-Bold.ttf
```

## 测试 OG 图像生成

访问以下 URL 测试：

```
http://localhost:3000/api/og?type=bazi&title=測試&lang=zh-TW
```

如果看到正确的图片，说明字体加载成功。

## 故障排除

### 问题：图片显示方框或乱码

**原因**: 字体文件未正确加载

**解决方案**:
1. 检查字体文件是否存在
2. 检查字体文件名是否正确
3. 检查 `lib/generateOgImage.ts` 中的字体路径

### 问题：构建失败

**原因**: 字体文件过大或路径错误

**解决方案**:
1. 使用 WOFF2 格式减小文件大小
2. 检查 `next.config.mjs` 配置
3. 确保字体文件在 `public/` 目录下

### 问题：Edge Runtime 不支持

**原因**: Edge Runtime 不支持某些 Node.js API

**解决方案**:
1. 确保 `app/api/og/route.tsx` 使用 `export const runtime = 'edge'`
2. 使用 `fetch` 加载字体文件，而不是 `fs`

## 相关文件

- `lib/generateOgImage.ts`: OG 图片生成逻辑
- `app/api/og/route.tsx`: OG 图片 API 路由
- `components/ShareButtons.tsx`: 分享按钮组件
- `lib/shareTemplates.ts`: 分享文案模板
