# Pedidos Veloz — Projeto DevOps

Projeto acadêmico utilizando:

- Docker Compose
- Kubernetes
- CI/CD
- Terraform
- Observabilidade
- Microsserviços

## Como executar localmente

### Pré-requisitos

- Docker
- Docker Compose

### Subir os containers

```bash
docker-compose up --build
```

### Acessos

Gateway:
[http://localhost:8080](http://localhost:8080)

Pedidos:
[http://localhost:3001](http://localhost:3001)

Estoque:
[http://localhost:3002](http://localhost:3002)

Pagamentos:
[http://localhost:3003](http://localhost:3003)

## Kubernetes

Aplicar manifests:

```bash
kubectl apply -f k8s/
```

## CI/CD

O pipeline executa:

* Build
* Testes
* Push da imagem
* Deploy automatizado

## Terraform

Provisionamento de infraestrutura AWS EKS.
