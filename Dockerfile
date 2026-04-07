FROM node:18-alpine

# Creazione della directory dell'app
WORKDIR /usr/src/app

# Copia dei file package
COPY package*.json ./

# Installazione delle dipendenze
RUN npm install

# Copia del codice sorgente
COPY . .

# Esposizione porta (il default è 4000)
EXPOSE 4000

# Avvio server
CMD ["npm", "start"]
