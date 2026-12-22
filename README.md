# NextGen Social Chat (AddaLoop)

Stage 1 of 9: project setup. Not production-ready.

## চালানো (Node.js 22+)
    npm install
    npm run dev        # http://localhost:3000

## GitHub-এ তোলা
github.com-এ একটি খালি repository বানান (README ছাড়া), তারপর:

    git init
    git add .
    git commit -m "Stage 1: project setup"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/nextgen-social-chat.git
    git push -u origin main

## Cloudflare-এর সাথে যুক্ত করা
1. dash.cloudflare.com > Workers & Pages > Create > Import a repository
2. GitHub অনুমতি দিন, repository বেছে নিন
3. Project name: `nextgen-social-chat` (wrangler.jsonc-এর name-এর সাথে মিলতে হবে)
4. Build command: `npx opennextjs-cloudflare build`
5. Deploy command: `npx opennextjs-cloudflare deploy`
6. Deploy চাপুন। এরপর প্রতিবার `git push` করলে নিজে থেকেই deploy হবে।

Custom domain: Worker > Settings > Domains & Routes > Add > Custom Domain
