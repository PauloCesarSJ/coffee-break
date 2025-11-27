FROM nginx:alpine

# Copiar arquivos estáticos para o diretório do nginx
COPY . /usr/share/nginx/html

# Expor a porta 80
EXPOSE 80

# Comando padrão para iniciar o nginx
CMD ["nginx", "-g", "daemon off;"]