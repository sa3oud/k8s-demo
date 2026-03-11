FROM nginx:alpine
COPY packages/docs/build /usr/share/nginx/html
COPY packages/docs/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
