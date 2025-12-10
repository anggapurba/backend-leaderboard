# ---------- PRODUCTION STAGE ----------
FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY prisma ./prisma
COPY package*.json ./

# Install Prisma CLI only for migration
RUN npm install prisma --save-dev

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
