# Image de base legere contenant le serveur web NGINX.
FROM nginx:1.27-alpine

# Copie l'interface web dans le dossier servi par NGINX.
COPY login/ /usr/share/nginx/html/

# NGINX ecoute sur le port HTTP 80 du conteneur.
EXPOSE 80

# Verification de sante pour confirmer que NGINX repond correctement.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

