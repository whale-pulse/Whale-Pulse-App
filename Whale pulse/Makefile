.PHONY: help install build test deploy clean

help:
	@echo "True Stack - Makefile Commands"
	@echo ""
	@echo "  make install     - Install all dependencies"
	@echo "  make build       - Build the project"
	@echo "  make test        - Run tests"
	@echo "  make deploy      - Deploy to devnet"
	@echo "  make clean       - Clean build artifacts"

install:
	npm install
	cd frontend && npm install
	cd contracts && anchor build

build:
	npm run build
	cd contracts && anchor build

test:
	npm test
	cd contracts && anchor test

deploy:
	cd contracts && anchor deploy --provider.cluster devnet

clean:
	rm -rf dist
	rm -rf node_modules
	rm -rf frontend/node_modules
	rm -rf contracts/target
	rm -rf .anchor

