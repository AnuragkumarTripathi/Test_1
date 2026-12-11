FROM jenkins/jenkins:lts
USER root
RUN apt-get update && apt-get install -y docker.io curl \
 && curl -LO "https://dl.k8s.io/release/$(curl -Ls https://dl.k8s.io/release/stable.txt)/bin/linux/$(dpkg --print-architecture)/kubectl" \
 && install kubectl /usr/local/bin/kubectl && rm kubectl
 
FROM node:20-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 8081

CMD [ "node", "app.js" ]
