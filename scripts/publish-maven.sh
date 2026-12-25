#!/usr/bin/env bash
# Assina o pacote Java já gerado e o publica no Maven Central.
# Uso: MAVEN_GPG_KEY=... MAVEN_GPG_PASSPHRASE=... MAVEN_CENTRAL_USERNAME=... MAVEN_CENTRAL_PASSWORD=... scripts/publish-maven.sh <repositório Maven local> <nome>
set -euo pipefail

name=$2
api=https://central.sonatype.com/api/v1/publisher
authorization="Authorization: Bearer $(printf '%s:%s' "$MAVEN_CENTRAL_USERNAME" "$MAVEN_CENTRAL_PASSWORD" | base64 | tr -d '\n')"

pom=$(realpath "$(find "$1" -name '*.pom')")
work=$(mktemp -d)
cd "$work"
mvn -B -ntp org.apache.maven.plugins:maven-gpg-plugin:3.2.8:sign-and-deploy-file -Dgpg.signer=bc -DrepositoryId=staging -Durl="file://$work/staging" \
  -DpomFile="$pom" -Dfile="${pom%.pom}.jar" -Dsources="${pom%.pom}-sources.jar" -Djavadoc="${pom%.pom}-javadoc.jar"
find staging -name 'maven-metadata.xml*' -delete
(cd staging && zip -qr ../bundle.zip .)

id=$(curl -sf --max-time 600 -H "$authorization" -F bundle=@bundle.zip "$api/upload?name=$name&publishingType=AUTOMATIC")
echo "deployment $id"
for _ in $(seq 1 90); do
  status=$(curl -sf --max-time 60 -X POST -H "$authorization" "$api/status?id=$id")
  state=$(jq -r .deploymentState <<< "$status")
  echo "$state"
  case "$state" in
    PUBLISHED) exit 0 ;;
    FAILED) jq .errors <<< "$status"; exit 1 ;;
  esac
  sleep 20
done
echo "O Maven Central não terminou em 30 minutos." >&2
exit 1
