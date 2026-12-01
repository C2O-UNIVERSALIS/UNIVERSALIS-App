@rem SPDX-License-Identifier: Apache-2.0
@echo off
setlocal
"%~dp0runtime\node.exe" "%~dp0app\server.mjs" %*
