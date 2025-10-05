# Use official Node.js runtime
FROM node:18-slim

# Create app directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy app source
COPY server.js ./

# Expose port
EXPOSE 8080

# Set environment variable for production
ENV NODE_ENV=production

# Start server
CMD [ "node", "server.js" ]
