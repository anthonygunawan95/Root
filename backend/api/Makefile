_cp:
	cp -r ../db db_temp

_rm:
	rm -rf db_temp

_cp-windows:
	xcopy /E /I ..\db db_temp

_rm-windows:
	del /F /Q main
	rmdir /S /Q db_temp

auth:
	$(MAKE) -f ../gcp/Makefile _auth

deploy-production:
	$(MAKE) _cp
	$(MAKE) -f ../gcp/Makefile _deploy NAME=api-1
	$(MAKE) _rm

deploy-production-windows:
	$(MAKE) _cp-windows
	$(MAKE) -f ../gcp/Makefile _deploy-windows NAME=api-1
	$(MAKE) _rm-windows

deploy-staging:
	$(MAKE) _cp
	$(MAKE) -f ../gcp/Makefile _deploy NAME=staging-api-1
	$(MAKE) _rm

deploy-mixpanel-job:
	$(MAKE) _cp
	$(MAKE) -f ../gcp/Makefile _deploy-job NAME=mixpanel-job DOCKERFILE_NAME=cmd/mixpanel/Dockerfile
	$(MAKE) _rm

.PHONY: _cp _rm auth deploy-production-windows deploy-production deploy-staging
