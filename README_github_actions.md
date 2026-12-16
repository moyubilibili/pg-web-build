# 用 GitHub Actions 免费云端 Windows 编译（不需要云电脑）

思路：把这份工程推到 GitHub，GitHub 的 Windows 运行器（免费）会自动下载官方
Cocos Creator 2.4.5 并执行 `--build "platform=web-mobile;debug=false"`，
构建完成后产物 `web-mobile` 作为 artifact 可下载回手机。

## 前置：GitHub 账号 + 一个新仓库

1. 登录 GitHub → New repository → 仓库名随意（如 `pg-web-build`）→ 选 **Public** → 创建。
2. 建一个 Personal Access Token（Classic），勾选 `repo`、`workflow` 权限。

## 方法一：用 git 命令推（在手机 Termux 里即可）

```bash
# 以 Termux 身份进入工程
cd /data/data/com.termux/files/home/kg_zxc_moblie_restore
git init
git add .
git commit -m "init: patched project + actions workflow"
git branch -M main
git remote add origin https://github.com/<你的用户名>/pg-web-build.git
git push -u origin main
# 用户名填 GitHub 用户名，密码填刚才的 token
```

## 方法二：把 token 给 AI，让 AI 用 API 推

提供 GitHub 用户名、仓库名、token（只给这一个库的细粒度权限即可），
我会用 GitHub API 把文件推到仓库。

## 触发与下载

- 推送后自动触发（`.github/workflows/build-cocos-web.yml`），也可在 Actions 页手动 Run workflow。
- 等 10~20 分钟，进入 Actions 运行的页面 → Artifacts 下载 **web-mobile**。
- 下载的 zip 解压到手机的 `pg_local/web/` 目录，覆盖之前的 index.html。
- 手机浏览器刷新 `http://127.0.0.1:8080/` 即可：游客登录 → 大厅 → 赏金女王。

## 说明

- 仓库是 670MB，GitHub 建议 <1GB，可用；单文件最大 6.3MB，不会触发 100MB 限制。
- 构建产物在 workflow 里的路径是 `build/web-mobile`。
- 若 Actions 构建失败，把 build-log artifact 内容发我，我据此调整。
