.PHONY: serve
serve:
	zola serve

.PHONY: build
build:
	zola build

.PHONY: deploy
deploy:
	./deploy.sh
