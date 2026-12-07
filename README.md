# Portfolio de Tayyip Yildirimer

Portfolio statique : ouvrez `index.html` dans un navigateur.

## Ajouter la photo de profil

La photo originale est conservée dans `assets/tayyip-yildirimer.jpg`. La version détourée et inversée affichée sur l’accueil se trouve dans `assets/TayyipYildirimer-bcless.png`.

Le favicon TAF se trouve dans `assets/favicon.png` ; il est dérivé du logo `assets/TAF_Capsule.png`.

## Documents de profil

Le PDF LinkedIn et les captures mentionnés ne se trouvaient pas dans le dossier lors de la création. Ils pourront servir à compléter et vérifier les informations, en particulier les détails de la certification **OutSystems Associate Reactive Developer**.
# Suivi des visites TAF Tech

La pile CloudFormation `taf-tech-visitor-tracking` a été créée dans le compte Happy Path, région `eu-north-1`.

- Endpoint public en écriture seule : `https://ha74z7h2e7.execute-api.eu-north-1.amazonaws.com/visits`
- Table DynamoDB : `taf-tech-visitor-tracking-VisitsTable-19LHMJ2ZP3IOF`
- Route : `POST /visits`; aucune route publique de lecture.
- API Gateway limite le débit configuré à 1 requête/seconde, rafale 5.
- Lambda enregistre uniquement l’IP source fournie par API Gateway, l’heure UTC, le jour UTC et une date TTL à 30 jours. Elle n’écrit pas l’IP dans ses journaux.
- DynamoDB est en capacité à la demande, sans PITR ni sauvegarde, avec protection contre la suppression accidentelle. La pile conserve la table si elle est supprimée.
- La suppression TTL est asynchrone : 30 jours est la date d’expiration demandée, et non une garantie de suppression à la seconde près.
- Le site envoie une requête sans corps uniquement en HTTPS; localhost et les aperçus HTTP ne sont pas suivis. Une mention visible est affichée dans le pied de page.

Les styles sont dans `css/`, les scripts dans `js/`, les images et logos dans `assets/`, et l’infrastructure AWS ainsi que son estimation dans `aws/`. Le fichier `aws/visitor-tracking.yaml` décrit l’infrastructure. Pour la mettre à jour depuis la racine du projet :

```powershell
& 'C:\Program Files\Amazon\AWSCLIV2\aws.exe' cloudformation deploy --template-file aws/visitor-tracking.yaml --stack-name taf-tech-visitor-tracking --capabilities CAPABILITY_IAM --profile happy-path --region eu-north-1
```

L’adresse IP complète associée à l’heure de visite peut être une donnée personnelle. L’usage « personnel » n’est pas à lui seul une exemption générale au RGPD; il faut déterminer et expliquer la base juridique et les informations destinées aux visiteurs avant publication.
