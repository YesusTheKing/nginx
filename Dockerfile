FROM node:14

WORKDIR /app

COPY server.js .
COPY index.html .
COPY images ./images
COPY assets ./assets
COPY style ./style
COPY package.json .

RUN npm install

EXPOSE 3000

CMD [ "node", "server.js" ]