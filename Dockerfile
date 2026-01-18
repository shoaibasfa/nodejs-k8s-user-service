# Use lightweight NodeJS image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy dependency files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install --only=production

# Copy application source
COPY src ./src

# Expose application port
EXPOSE 3000

# Start the application
CMD ["node", "src/server.js"]

