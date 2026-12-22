FROM python:3.13-alpine AS regional
WORKDIR /source
COPY *.html ./
COPY legal/ legal/
COPY pages/ pages/
COPY scripts/build-regions.sh ./
COPY css/ css/
COPY js/ js/
COPY i18n/ i18n/
COPY scripts/build-languages.py ./
RUN sh build-regions.sh /site && python build-languages.py /site

# Use nginx alpine for a lightweight image
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy entrypoint script
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

COPY --from=regional /site/ /site/
COPY assets/ /static/assets/
COPY css/ /static/css/
COPY js/ /static/js/

# Use entrypoint to handle PORT substitution
ENTRYPOINT ["/entrypoint.sh"]
