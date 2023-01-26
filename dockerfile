FROM node as builder

WORKDIR /node
COPY package.json .
RUN npm install

FROM node as app

WORKDIR /app
COPY --from=builder /node/node_modules .
COPY . .

EXPOSE 80
CMD ["npm", "run", "prod"]
