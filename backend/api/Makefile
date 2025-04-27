_cp:
	cp -r ../db db_temp

_rm:
	rm -rf db_temp

auth:
	$(MAKE) -f ../gcp/Makefile _auth

deploy-production:
	$(MAKE) _cp
	$(MAKE) -f ../gcp/Makefile _deploy NAME=api-1
	$(MAKE) _rm

deploy-staging:
	$(MAKE) _cp
	$(MAKE) -f ../gcp/Makefile _deploy NAME=staging-api-1
	$(MAKE) _rm

.PHONY: _cp _rm auth deploy-production deploy-staging
