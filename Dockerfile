# Stage 1: Build production static assets
FROM node:20-alpine AS build

WORKDIR /app

# Copy package definitions first for optimal layer caching
COPY package.json package-lock.json ./

# Install dependencies using npm install to handle transitive lockfile entries
RUN npm install

# Copy application source code
COPY . .

# Run production build
RUN npm run build

# Stage 2: Serve production assets with Nginx
FROM nginx:alpine

# Copy custom Nginx configuration for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static assets from build stage
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
