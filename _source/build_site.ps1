# Rebuild index.html in the repository root (Windows). Needs Python with pyyaml, pillow and numpy.
$ErrorActionPreference = 'Stop'
$env:PYTHONUTF8 = '1'
$env:SITE_REPO = '..'; $env:SITE_OUT = '..'
$env:SITE_IMG = '../assets/pacific/img/'; $env:SITE_TH = '../assets/pacific/th/'
Push-Location $PSScriptRoot
try { python src/next/build.py --site; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE } }
finally { Pop-Location }
