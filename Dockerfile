# ==========================================
# Stage 1: Build React/Vite application
# ==========================================
FROM node:20-alpine AS build

WORKDIR /app

# Vite environment variable passed during Docker build
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

ARG VITE_GRIDLINES_API_KEY
ARG VITE_GRIDLINES_ENV

ENV VITE_GRIDLINES_API_KEY=$VITE_GRIDLINES_API_KEY
ENV VITE_GRIDLINES_ENV=$VITE_GRIDLINES_ENV

# Copy package files first
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build React/Vite application
RUN npm run build


# ==========================================
# Stage 2: Nginx production server
# ==========================================
FROM nginx:alpine

# Custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy production frontend
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx listens on port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]