# Use the official Node.js image as the base image
FROM node:16-alpine AS build

# Set the working directory inside the container
WORKDIR /lastName_firstName_ui_garden

# Copy package.json and package-lock.json to the working directory
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the React application for production
RUN npm run build

# Use a lightweight web server to serve the production build
FROM nginx:alpine

# Copy the build output to the Nginx HTML directory
COPY --from=build /makurumidze_kudakwashe_ui_garden/build /usr/share/nginx/html

# Expose port 8083
EXPOSE 8083

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]