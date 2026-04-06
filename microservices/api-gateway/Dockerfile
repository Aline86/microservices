FROM node:20
RUN apt-get update && apt-get install -y postgresql-client
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install  
RUN npm install @prisma/client                   # npm install au lieu de npm ci pour prendre le nouveau package.json
COPY . .
RUN npx prisma generate
EXPOSE 3001
ENV PORT=3001
ENV HOSTNAME=0.0.0.0
CMD ["npm", "run", "start:dev"]