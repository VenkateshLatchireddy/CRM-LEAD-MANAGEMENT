FROM node:18

WORKDIR /app

# Copy package.json first
COPY package*.json ./

# Install dependencies inside container
RUN npm install --legacy-peer-deps
RUN npm rebuild bcrypt --build-from-source

# Copy rest of backend code
COPY . .

EXPOSE 5000
CMD ["npm", "run", "dev"]
