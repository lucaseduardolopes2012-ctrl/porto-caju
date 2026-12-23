# servidor de salas do Porto Caju
FROM debian:bookworm-slim
WORKDIR /srv
COPY servidor.x86_64.gz servidor.pck ./
RUN gunzip servidor.x86_64.gz && chmod +x servidor.x86_64
ENV HOME=/tmp PORT=10000
EXPOSE 10000
CMD ["./servidor.x86_64","--headless"]
