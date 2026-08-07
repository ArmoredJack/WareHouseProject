# Usa una versione ufficiale di Node
FROM node:24

# Crea la directory dell'app
WORKDIR /usr/src/app

# Copia i file per installare le dipendenze
COPY package.json ./
RUN npm install

# Copia il codice sorgente
COPY . .

# Esponi la porta su cui gira il server (es. 3000)
EXPOSE 8000

# Comando di avvio
CMD ["node", "app.js"]