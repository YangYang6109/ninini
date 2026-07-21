# 三角洲人脸工具本地部署版

这是从 `EasonXavier.github.io` 中定位到的 `singledeviceDFTFA` 工具，并整理成的独立静态项目。

## 入口

- `index.html`：模式选择页
- `mobile.html`：手机摄像头扫码模式
- `pc.html`：电脑屏幕共享识别模式
- `assets/`：样式、版本信息、扫码逻辑和本地化的 `jsQR` 识别库

## 本地启动

在本目录打开终端后运行：

```powershell
npm start
```

然后访问：

```text
http://127.0.0.1:5173/
```

## 注意

摄像头、屏幕共享和剪贴板能力需要浏览器的安全上下文。`127.0.0.1` 属于浏览器认可的本地安全地址，建议使用上面的地址访问，不要直接双击打开 HTML 文件。

## 免费发布给别人使用

这个项目是纯静态网页，最适合放到 GitHub Pages、Cloudflare Pages、Netlify 这类免费静态托管服务上。

推荐最省事的方式：

1. 新建一个 GitHub 仓库。
2. 把本目录里的全部文件上传到仓库根目录。
3. 在仓库 `Settings -> Pages` 中启用 GitHub Pages。
4. 发布源选择 `Deploy from a branch`，分支选择 `main`，目录选择 `/root`。
5. 等待页面生成后，把 `https://你的用户名.github.io/仓库名/` 发给别人。

使用公开 HTTPS 地址后，手机摄像头、电脑屏幕共享和剪贴板功能才更容易被浏览器允许。
"# ninini" 
