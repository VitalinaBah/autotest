# Версія образу збігається з @playwright/test у package.json (1.63.0)
FROM mcr.microsoft.com/playwright:v1.63.0-noble

WORKDIR /app

# Спершу лише маніфести – шар із залежностями кешується між збираннями
COPY package*.json ./
RUN npm ci

COPY . .

ENV TZ=Europe/Kyiv
ENV CI=true

CMD ["npx", "playwright", "test"]
