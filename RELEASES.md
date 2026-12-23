# Cómo publicar una release sin `gh`

Hay tres formas. La A es la que usa este repo.

## A) Con una GitHub Action y un tag (solo hace falta git + la deploy key)
`.github/workflows/release.yml` crea la release cuando subes un tag `vX.Y.Z`, usando el token del propio repo.

```bash
git switch -c release-v0.2.0 main
mkdir -p release/v0.2.0
cp RELEASE_NOTES.md  release/v0.2.0/RELEASE_NOTES.md        # el cuerpo de la release
cp *.AppImage *.deb *.tar.gz release/v0.2.0/                 # los ficheros a adjuntar
(cd release/v0.2.0 && sha256sum $(ls | grep -v RELEASE_NOTES.md) > SHA256SUMS)
git add release && git commit -m "Release v0.2.0"
git tag v0.2.0
git push origin v0.2.0          # solo el tag: main no se llena de binarios
git switch main && git branch -D release-v0.2.0
```
El workflow comprueba las sumas y ejecuta `gh release create` con los ficheros. Cada fichero debe pesar menos de 100 MB (límite de git de GitHub); las releases admiten hasta 2 GB por asset, pero por este camino manda el límite de git.

## B) Con la API y `curl` (necesita un token)
Crea un *fine-grained token* con permiso **Contents: Read and write** sobre el repo.

```bash
export TOKEN=github_pat_...   OWNER=D1se0  REPO=nmap-observatory-site  TAG=v0.2.0
# 1) crear la release (el cuerpo sale de RELEASE_NOTES.md)
python3 -c 'import json,sys;print(json.dumps({"tag_name":sys.argv[1],"name":"NMAP OBSERVATORY "+sys.argv[1],"body":open("RELEASE_NOTES.md").read()}))' $TAG > payload.json
ID=$(curl -s -X POST -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
     https://api.github.com/repos/$OWNER/$REPO/releases -d @payload.json | python3 -c 'import json,sys;print(json.load(sys.stdin)["id"])')
# 2) subir cada fichero
for f in *.AppImage *.deb *.tar.gz SHA256SUMS; do
  curl -s -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/octet-stream" \
       --data-binary @"$f" "https://uploads.github.com/repos/$OWNER/$REPO/releases/$ID/assets?name=$f" >/dev/null && echo "subido $f"
done
```
Nunca guardes el token en el repo ni lo pegues en logs.

## C) Desde la web
*Releases → Draft a new release* → elige o crea el tag → pega las notas → arrastra los ficheros → *Publish release*.
