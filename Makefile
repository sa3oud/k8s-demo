.PHONY: dev build-survey deploy clean status logs

dev-storybook:
	yarn storybook

dev-survey:
	cd packages/demo-app && yarn dev

build:
	eval $$(minikube docker-env) && \
	docker build -t k8s-design-system:latest . && \
	docker build -t k8s-design-system-survey:latest packages/demo-app

deploy: build
	kubectl apply -f k8s/
	minikube addons enable ingress
	@echo "\n✅ Add to /etc/hosts:"
	@echo "$$(minikube ip) design-system.local survey.design-system.local docs.design-system.local"

open-storybook:
	open http://design-system.local

open-survey:
	open http://survey.design-system.local

clean:
	kubectl delete -f k8s/ --ignore-not-found

status:
	kubectl get pods,svc,ingress -l app=design-system

logs:
	kubectl logs -l app=design-system --tail=50 -f
