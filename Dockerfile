# Use nginx alpine for a lightweight image
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy entrypoint script
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Copy static files to nginx html directory
COPY . /usr/share/nginx/html

# Remove unnecessary files from the image
RUN rm -f /usr/share/nginx/html/Dockerfile \
    && rm -f /usr/share/nginx/html/nginx.conf \
    && rm -f /usr/share/nginx/html/entrypoint.sh \
    && rm -f /usr/share/nginx/html/.dockerignore \
    && rm -rf /usr/share/nginx/html/.git \
    && rm -rf /usr/share/nginx/html/.claude

# Use entrypoint to handle PORT substitution
ENTRYPOINT ["/entrypoint.sh"]
