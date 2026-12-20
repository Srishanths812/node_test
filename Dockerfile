FROM node:27.0.0-alpha.0.3.0-trixie-slim
WORKDIR /app
COPY package.json .
RUN npm i
COPY . .
EXPOSE 8000
CMD ["node", "index.js"]