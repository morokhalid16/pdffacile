// Contenu des guides (français). cat : 'demarches' | 'signature' | 'pages' | 'convertir' (voir CATS dans gen.mjs). Chaque guide : { file, cat, title, desc, h1, lead, tool: [href, label], sections: [{id,h2,html}], faq: [[q,a]], related: [files] }
export const GUIDES = [
{
  file: 'guide-signer-contrat-location-pdf.html',
  cat: 'signature',
  short: 'Signer un contrat de location en PDF',
  title: 'Comment signer un contrat de location en PDF (gratuit, sans imprimer)',
  desc: "Signer un bail ou un contrat de location en PDF depuis votre ordinateur ou téléphone : étapes, validité de la signature électronique, parapher les pages et faire signer l'autre partie.",
  h1: 'Comment signer un contrat de location en PDF',
  lead: "Vous avez reçu un bail à signer et vous n'avez ni imprimante ni scanner ? Voici comment le signer en quelques minutes, directement depuis votre navigateur, et ce qu'il faut savoir sur la valeur de cette signature.",
  tool: ['signer-pdf.html', 'Signer mon contrat maintenant'],
  sections: [
    { id: 'valable', h2: 'Un contrat de location signé en PDF est-il valable ?', html: `
      <p>Oui, la signature électronique est reconnue en France : le Code civil admet qu'un acte puisse être signé sous forme électronique, et le règlement européen eIDAS définit plusieurs niveaux de signature. Pour un contrat de location entre particuliers, on voit couramment :</p>
      <ul>
        <li><strong>La signature électronique « simple »</strong> : votre signature manuscrite dessinée ou insérée sur le PDF. C'est ce que permet cet outil. Elle est pratique et largement utilisée pour des documents courants.</li>
        <li><strong>La signature « avancée » ou « qualifiée »</strong> : réalisée via un prestataire de confiance (Yousign, DocuSign, etc.) qui vérifie l'identité des signataires et produit un certificat. Elle offre une force probante renforcée.</li>
      </ul>
      <p>Avec une signature simple, en cas de désaccord, c'est à celui qui s'en prévaut de démontrer qu'elle est fiable (échanges d'e-mails, copies, témoins de l'accord…). Si l'enjeu est important ou si une partie l'exige, passez par un prestataire. Pour un acte aux exigences particulières (par exemple un acte de cautionnement), renseignez-vous sur les mentions obligatoires avant de signer. Ce guide est informatif et ne remplace pas un conseil juridique.</p>` },
    { id: 'etapes', h2: 'Signer le contrat en 5 étapes', html: `
      <ol>
        <li><strong>Relisez tout le contrat</strong> : durée, loyer, charges, dépôt de garantie, état des lieux, clauses particulières. Une fois signé, il engage les deux parties.</li>
        <li>Ouvrez l'outil <a href="signer-pdf.html">Signer un PDF</a> et choisissez votre fichier. Il reste sur votre appareil : rien n'est envoyé.</li>
        <li><strong>Créez votre signature</strong> : dessinez-la avec la souris ou le doigt, tapez votre nom avec une police manuscrite, ou importez une photo de votre signature.</li>
        <li><strong>Placez-la</strong> au bon endroit, dans la case « Le locataire » ou « Le bailleur », puis ajustez sa taille. Utilisez l'outil « Date » et « Texte » pour compléter « Fait à… le… » et les mentions demandées.</li>
        <li>Cliquez sur « Télécharger le PDF signé » et conservez le fichier.</li>
      </ol>` },
    { id: 'parapher', h2: 'Faut-il parapher chaque page ?', html: `
      <p>De nombreux contrats prévoient que chaque page soit paraphée, c'est-à-dire marquée de vos initiales, afin de prouver que les deux parties ont lu l'ensemble du document. Si c'est demandé, ajoutez vos initiales en bas de chaque page : l'outil de signature permet de coller la même signature (ou de taper vos initiales avec l'outil « Texte ») sur chaque page. Mentionnez aussi le nombre de pages, par exemple « Page 3 / 12 », si le contrat le demande.</p>` },
    { id: 'autre-partie', h2: 'Faire signer l\'autre partie', html: `
      <p>Plusieurs méthodes fonctionnent bien :</p>
      <ul>
        <li><strong>Chacun signe le même PDF à son tour</strong> : vous signez, vous envoyez le fichier à l'autre partie, qui l'ouvre dans le même outil et ajoute sa signature à sa place. Le PDF final contient les deux signatures.</li>
        <li><strong>Deux exemplaires séparés</strong> : chacun signe sa copie, puis vous échangez les fichiers. Gardez bien les deux versions.</li>
      </ul>
      <p>Envoyez le document par e-mail en précisant clairement l'objet (« Bail signé – adresse du logement »), et conservez l'e-mail comme preuve de la date d'envoi.</p>` },
    { id: 'conseils', h2: 'Nos conseils avant d\'envoyer', html: `
      <ul>
        <li><strong>Vérifiez le PDF final</strong> en l'ouvrant : la signature est-elle lisible, bien placée, sans masquer du texte ?</li>
        <li><strong>Gardez une copie</strong> du contrat signé, sur votre ordinateur et dans un espace sécurisé.</li>
        <li><strong>Ne signez jamais un document incomplet</strong> (cases vides, montants manquants).</li>
        <li>Si le fichier est lourd à envoyer, utilisez l'outil <a href="compresser-pdf.html">Compresser un PDF</a>.</li>
        <li>Pour joindre les justificatifs du dossier, regroupez-les avec <a href="fusionner-pdf.html">Fusionner des PDF</a>.</li>
      </ul>` },
  ],
  faq: [
    ['Puis-je signer un bail depuis mon téléphone ?', "Oui. Ouvrez l'outil dans le navigateur de votre téléphone, choisissez le PDF et dessinez votre signature avec le doigt. Voir notre page « Signer un PDF sur téléphone »."],
    ['Ma signature dessinée à la souris est-elle valable ?', "C'est une signature électronique simple : elle est reconnue, mais sa force probante dépend du contexte. Pour un enjeu important, privilégiez un prestataire de signature électronique."],
    ['Mon contrat est-il envoyé sur un serveur ?', "Non. Le document est traité uniquement dans votre navigateur et ne quitte pas votre appareil."],
    ['Peut-on signer en plusieurs endroits du contrat ?', "Oui : vous pouvez placer autant de signatures, initiales, dates et textes que nécessaire sur toutes les pages."],
  ],
  related: ['guide-signer-pdf-sans-imprimer.html', 'guide-photos-justificatifs-pdf-dossier-location.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-fusionner-cv-lettre-motivation-pdf.html',
  cat: 'demarches',
  short: 'Fusionner CV et lettre de motivation en un seul PDF',
  title: 'Comment fusionner son CV et sa lettre de motivation en un seul PDF',
  desc: "Regrouper un CV et une lettre de motivation (et vos diplômes) dans un seul fichier PDF : étapes, ordre conseillé, nom du fichier, poids idéal et erreurs à éviter.",
  h1: 'Fusionner son CV et sa lettre de motivation en un seul PDF',
  lead: "Beaucoup de sites d'emploi et de formulaires de candidature n'acceptent qu'un seul fichier. Voici comment réunir votre CV, votre lettre de motivation et, si besoin, vos diplômes dans un PDF propre, léger et facile à lire par les recruteurs.",
  tool: ['fusionner-pdf.html', 'Fusionner mes documents'],
  also: ['organiser-pdf.html'],
  sections: [
    { id: 'pourquoi', h2: 'Pourquoi un seul fichier ?', html: `
      <ul>
        <li><strong>Moins de risque d'oubli</strong> : le recruteur reçoit tout d'un coup, dans le bon ordre.</li>
        <li><strong>Un seul champ de dépôt</strong> sur de nombreux sites de candidature.</li>
        <li><strong>Plus pro</strong> : un document unique nommé proprement fait meilleure impression que trois pièces jointes disparates.</li>
      </ul>
      <p>Si l'offre demande explicitement deux fichiers séparés, respectez cette consigne : ne fusionnez que lorsque c'est possible ou demandé.</p>` },
    { id: 'etapes', h2: 'Fusionner en 4 étapes', html: `
      <ol>
        <li>Exportez votre CV et votre lettre en <strong>PDF</strong> depuis Word, Google Docs ou Canva (« Fichier > Télécharger / Enregistrer sous > PDF »).</li>
        <li>Ouvrez l'outil <a href="fusionner-pdf.html">Fusionner des PDF</a> et ajoutez les fichiers. Vous pouvez aussi ajouter des images (JPG, PNG), par exemple la photo d'un diplôme.</li>
        <li><strong>Glissez les fichiers</strong> dans l'ordre voulu.</li>
        <li>Cliquez sur « Fusionner » : le PDF final se télécharge. Vos fichiers ne quittent pas votre appareil.</li>
      </ol>` },
    { id: 'ordre', h2: 'Quel ordre choisir ?', html: `
      <p>L'ordre le plus courant est : <strong>lettre de motivation</strong>, puis <strong>CV</strong>, puis éventuellement diplômes ou attestations. Certains préfèrent le CV en premier pour les métiers très techniques : l'essentiel est que le recruteur trouve rapidement ce qu'il cherche. Placez les pièces complémentaires à la fin.</p>` },
    { id: 'nom', h2: 'Nom et poids du fichier', html: `
      <ul>
        <li><strong>Nom clair</strong> : <code>Prenom-Nom-CV-Lettre.pdf</code> plutôt que <code>document_final_v3.pdf</code>. Évitez les accents et les espaces si possible.</li>
        <li><strong>Poids</strong> : visez moins de 2 à 5 Mo. Beaucoup de sites limitent la taille des fichiers.</li>
        <li>Si le PDF est trop lourd (photos, diplômes scannés), passez par <a href="compresser-pdf.html">Compresser un PDF</a>.</li>
      </ul>` },
    { id: 'erreurs', h2: 'Erreurs à éviter', html: `
      <ul>
        <li><strong>Compresser un CV en « forte » ?</strong> Cette option transforme les pages en images : le texte n'est plus sélectionnable. Or certains logiciels de recrutement lisent le texte de votre PDF. Pour un CV, préférez la compression légère ou gardez le fichier tel quel.</li>
        <li><strong>Photographier son CV</strong> au lieu d'exporter un vrai PDF : la qualité baisse et le texte n'est pas lisible par les robots.</li>
        <li><strong>Laisser des pages blanches</strong> : vérifiez le PDF final et retirez les pages inutiles avec <a href="supprimer-page-pdf.html">Supprimer une page</a>.</li>
        <li><strong>Oublier de relire</strong> la lettre : une faute dans le nom de l'entreprise est très pénalisante.</li>
      </ul>` },
  ],
  faq: [
    ['Puis-je ajouter mon diplôme pris en photo ?', "Oui. L'outil accepte les images JPG et PNG : chacune devient une page du PDF, ajustée au format A4."],
    ['Combien de pages doit faire le PDF final ?', "Un CV tient généralement sur une page, une lettre sur une page. Avec les pièces complémentaires, restez sur quelques pages pour que le recruteur ne s'y perde pas."],
    ['Le fichier est-il envoyé à un serveur ?', "Non, la fusion se fait dans votre navigateur. Votre CV, qui contient vos données personnelles, reste sur votre appareil."],
  ],
  related: ['guide-reduire-taille-pdf-email.html', 'guide-photos-justificatifs-pdf-dossier-location.html', 'guide-signer-pdf-sans-imprimer.html'],
},
{
  file: 'guide-reduire-taille-pdf-email.html',
  cat: 'convertir',
  short: 'Réduire la taille d\'un PDF pour l\'envoyer par e-mail',
  title: "Comment réduire la taille d'un PDF pour l'envoyer par e-mail",
  desc: "Votre PDF est trop lourd pour un e-mail ? Méthodes pour le compresser sans le rendre illisible : compression légère ou forte, scan, photos, et alternatives (lien de partage).",
  h1: "Réduire la taille d'un PDF pour l'envoyer par e-mail",
  lead: "« Le fichier est trop volumineux. » Ce message arrive souvent avec des PDF contenant des photos ou des scans. Voici comment alléger votre document, quelle méthode choisir, et quoi faire si ça ne suffit pas.",
  tool: ['compresser-pdf.html', 'Compresser mon PDF'],
  sections: [
    { id: 'limites', h2: 'Quelle taille maximale pour un e-mail ?', html: `
      <p>Chaque messagerie impose une limite aux pièces jointes, généralement comprise entre <strong>10 et 25 Mo</strong> selon le service. Les messageries professionnelles sont parfois plus strictes. De plus, une pièce jointe est encodée avant l'envoi, ce qui l'alourdit un peu : visez donc <strong>moins de la moitié</strong> de la limite si vous avez plusieurs fichiers. Vérifiez la limite de votre service ou celle de votre destinataire.</p>` },
    { id: 'pourquoi-lourd', h2: 'Pourquoi un PDF est-il si lourd ?', html: `
      <ul>
        <li><strong>Des photos en haute résolution</strong>, souvent bien au-delà de ce qui est utile à l'écran ou à l'impression.</li>
        <li><strong>Un document scanné</strong> : chaque page est une grande image, ce qui donne vite plusieurs dizaines de Mo.</li>
        <li><strong>Des polices et objets intégrés</strong> en grand nombre (plus rare).</li>
      </ul>
      <p>Un PDF qui ne contient que du texte pèse en général très peu : s'il est lourd, il y a presque toujours des images.</p>` },
    { id: 'methodes', h2: 'Deux méthodes de compression', html: `
      <p>Avec l'outil <a href="compresser-pdf.html">Compresser un PDF</a>, vous avez le choix :</p>
      <ul>
        <li><strong>Compression légère</strong> : le fichier est réécrit de façon optimisée. Le texte reste sélectionnable et rien n'est dégradé, mais le gain est parfois modeste.</li>
        <li><strong>Compression forte</strong> : chaque page est convertie en image JPEG de qualité réduite, au niveau Haute, Moyenne ou Basse. Le gain est souvent spectaculaire sur les scans et les documents illustrés, mais le texte n'est plus sélectionnable ni recherchable.</li>
      </ul>
      <p>Commencez par la légère. Si ça ne suffit pas, essayez la forte en qualité « Haute » ou « Moyenne » et comparez les tailles avant/après affichées.</p>` },
    { id: 'autres', h2: 'Autres moyens d\'alléger un PDF', html: `
      <ul>
        <li><strong>Supprimer les pages inutiles</strong> (pages blanches, annexes) avec l'outil <a href="supprimer-page-pdf.html">Supprimer une page</a>.</li>
        <li><strong>Scanner à une résolution plus basse</strong> : 150 dpi suffisent pour lire un document ; 300 dpi n'est utile que pour les petits caractères ou l'archivage.</li>
        <li><strong>Découper en plusieurs envois</strong> : envoyez le document en deux e-mails.</li>
        <li><strong>Utiliser un lien de partage</strong> (cloud, transfert de fichiers) au lieu d'une pièce jointe.</li>
      </ul>` },
    { id: 'attention', h2: 'À vérifier avant d\'envoyer', html: `
      <ul>
        <li>Ouvrez le fichier compressé et <strong>vérifiez la lisibilité</strong>, surtout des petits caractères et des chiffres.</li>
        <li><strong>Gardez l'original</strong> : la compression forte est irréversible.</li>
        <li>Pour un CV ou un document que des logiciels doivent lire, évitez la compression forte (le texte devient une image).</li>
      </ul>` },
  ],
  faq: [
    ['La compression abîme-t-elle mon PDF ?', "La compression légère ne change pas le contenu. La forte réduit la qualité des pages : le niveau « Haute » reste très lisible, « Basse » est réservé aux fichiers où le poids prime."],
    ['Pourquoi mon PDF ne diminue-t-il pas ?', "S'il ne contient que du texte, il est déjà léger. Les gros fichiers sont surtout des scans ou des photos : la compression forte y est efficace."],
    ['Mon document est-il envoyé à un serveur pour être compressé ?', "Non. La compression se fait dans votre navigateur, sur votre appareil."],
  ],
  related: ['guide-fusionner-cv-lettre-motivation-pdf.html', 'guide-photos-justificatifs-pdf-dossier-location.html', 'guide-signer-pdf-sans-imprimer.html'],
},
{
  file: 'guide-remplir-formulaire-administratif-pdf.html',
  cat: 'demarches',
  short: 'Remplir un formulaire administratif (CERFA) en PDF',
  title: 'Comment remplir un formulaire administratif (CERFA) en PDF',
  desc: "Remplir un formulaire PDF administratif sans l'imprimer : cases à compléter, texte, cases à cocher, date et signature. Conseils pour éviter les erreurs de dépôt.",
  h1: 'Remplir un formulaire administratif en PDF',
  lead: "Demande d'attestation, dossier, déclaration… Beaucoup de formulaires officiels existent en PDF. Voici comment les remplir directement sur ordinateur ou téléphone, sans imprimer, puis les signer et les envoyer.",
  tool: ['remplir-formulaire-pdf.html', 'Remplir mon formulaire'],
  sections: [
    { id: 'trouver', h2: 'Récupérer le bon formulaire', html: `
      <p>Téléchargez toujours le formulaire depuis le <strong>site officiel</strong> de l'administration concernée (par exemple service-public.fr ou le site de l'organisme). Vérifiez qu'il s'agit de la dernière version : un formulaire périmé peut être refusé. Méfiez-vous des sites tiers qui proposent des « formulaires » payants.</p>` },
    { id: 'types', h2: 'Formulaire interactif ou non ?', html: `
      <ul>
        <li><strong>Interactif</strong> : le PDF contient des champs que votre lecteur PDF vous laisse remplir.</li>
        <li><strong>Non interactif</strong> (cas fréquent, notamment pour les documents scannés) : il n'y a pas de champs. On écrit alors le texte « par-dessus » les cases.</li>
      </ul>
      <p>Notre outil fonctionne dans les deux cas pour <strong>ajouter du texte à n'importe quel endroit</strong>. Si le formulaire est interactif, il reste utile pour ajouter une date, une signature ou des mentions manquantes.</p>` },
    { id: 'etapes', h2: 'Remplir le formulaire en 5 étapes', html: `
      <ol>
        <li>Ouvrez <a href="remplir-formulaire-pdf.html">l'outil de remplissage</a> et choisissez votre PDF (il reste sur votre appareil).</li>
        <li>Choisissez l'outil <strong>Texte</strong>, cliquez dans chaque case, tapez, puis ajustez la taille de police pour qu'elle tienne dans la case.</li>
        <li>Pour une <strong>case à cocher</strong>, tapez un « X » dans la case avec l'outil Texte, ou dessinez une coche avec l'outil Dessin.</li>
        <li>Ajoutez la <strong>date</strong> avec l'outil « Date » et votre <strong>signature</strong> avec l'outil « Signature ».</li>
        <li>Relisez tout, puis téléchargez le PDF rempli.</li>
      </ol>` },
    { id: 'verifier', h2: 'Avant de déposer ou d\'envoyer', html: `
      <ul>
        <li><strong>Relisez chaque champ</strong> : numéros, dates, orthographe des noms. Une erreur peut retarder votre dossier.</li>
        <li>Vérifiez que <strong>toutes les pièces demandées</strong> sont jointes (pièce d'identité, justificatifs…). Pour les regrouper, utilisez <a href="fusionner-pdf.html">Fusionner des PDF</a> ou <a href="jpg-en-pdf.html">JPG en PDF</a> pour les photos.</li>
        <li><strong>Respectez le mode de dépôt demandé</strong> : certains organismes exigent leur service en ligne ou un envoi par courrier et n'acceptent pas un simple e-mail.</li>
        <li>Gardez une copie de ce que vous envoyez.</li>
      </ul>` },
    { id: 'confidentialite', h2: 'Vos données restent chez vous', html: `
      <p>Un formulaire contient souvent des informations sensibles : état civil, adresse, revenus, numéros. Avec cet outil, le document est traité <strong>dans votre navigateur</strong> et n'est jamais envoyé sur un serveur. Fermer la page efface tout : pensez donc à télécharger votre PDF avant de quitter.</p>` },
  ],
  faq: [
    ['Puis-je remplir un formulaire sur mon téléphone ?', "Oui. Ouvrez l'outil dans le navigateur du téléphone, touchez la case à remplir et tapez. Zoomez sur la page pour être plus précis."],
    ['Le texte que j\'ajoute peut-il être modifié ensuite ?', "Tant que vous n'avez pas téléchargé le PDF, vous pouvez déplacer, corriger ou supprimer chaque élément. Après le téléchargement, le texte est intégré au PDF."],
    ['Une administration accepte-t-elle un formulaire rempli ainsi ?', "Cela dépend de l'organisme. Beaucoup acceptent un PDF rempli et signé ; d'autres imposent leur téléservice. Vérifiez la procédure indiquée sur leur site."],
  ],
  related: ['guide-signer-pdf-sans-imprimer.html', 'guide-photos-justificatifs-pdf-dossier-location.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-photos-justificatifs-pdf-dossier-location.html',
  cat: 'demarches',
  short: 'Regrouper ses justificatifs en un seul PDF (dossier de location)',
  title: 'Transformer ses photos de justificatifs en un seul PDF (dossier de location)',
  desc: "Regrouper pièce d'identité, bulletins de salaire et autres justificatifs photographiés en un seul PDF propre pour un dossier de location : étapes, ordre, précautions contre la fraude.",
  h1: 'Regrouper ses justificatifs en un seul PDF pour un dossier de location',
  lead: "Un propriétaire ou une agence demande « un dossier complet en un seul PDF » ? Voici comment transformer les photos de vos justificatifs en un document propre, lisible et sécurisé, sans application à installer.",
  tool: ['jpg-en-pdf.html', 'Convertir mes photos en PDF'],
  also: ['fusionner-pdf.html'],
  sections: [
    { id: 'documents', h2: 'Quels documents prévoir ?', html: `
      <p>Un dossier de location comporte en général : une pièce d'identité, un justificatif de domicile, des justificatifs de revenus (bulletins de salaire, avis d'imposition) et un justificatif de situation professionnelle. <strong>La loi encadre la liste des pièces qu'un bailleur peut demander</strong> : il ne peut pas exiger n'importe quel document. En cas de doute, consultez les informations officielles sur le site de l'administration ou de votre ADIL.</p>` },
    { id: 'photos', h2: 'Bien photographier ses documents', html: `
      <ul>
        <li>Posez le document sur une <strong>surface plane et sombre</strong>, avec une bonne lumière naturelle, sans ombre ni reflet.</li>
        <li>Cadrez <strong>toute la page</strong>, bien droite, sans doigts sur les bords.</li>
        <li>Vérifiez que <strong>tout est lisible</strong> en zoomant sur la photo (chiffres, noms).</li>
        <li>Mieux vaut une photo nette qu'un grand nombre de photos floues.</li>
      </ul>` },
    { id: 'etapes', h2: 'Créer le PDF en 4 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="jpg-en-pdf.html">JPG en PDF</a> et ajoutez toutes vos photos (JPG ou PNG). Vous pouvez y joindre des PDF déjà existants, comme un avis d'imposition téléchargé.</li>
        <li><strong>Mettez-les dans l'ordre</strong> par glisser-déposer : identité, domicile, revenus, situation professionnelle.</li>
        <li>Cliquez sur « Créer le PDF » : chaque photo devient une page A4.</li>
        <li>Téléchargez et vérifiez que chaque page est lisible.</li>
      </ol>` },
    { id: 'securite', h2: 'Se protéger contre la fraude', html: `
      <p>Les documents d'identité et de revenus peuvent être détournés. Quelques précautions utiles :</p>
      <ul>
        <li>Ajoutez une mention sur chaque pièce, par exemple <em>« Copie destinée uniquement à la location de [adresse] – [date] »</em>, avec l'outil <a href="modifier-pdf.html">Modifier un PDF</a> (outil Texte). Cela décourage la réutilisation.</li>
        <li><strong>Masquez les informations inutiles</strong> (numéro de sécurité sociale sur un bulletin, par exemple) en posant un rectangle plein avec l'outil « Rectangle », mais n'oubliez pas que le texte d'origine reste présent dans le fichier d'origine : pour une confidentialité stricte, convertissez la page en image avec la compression forte de <a href="compresser-pdf.html">Compresser un PDF</a>.</li>
        <li>N'envoyez le dossier qu'à des interlocuteurs identifiés, par un canal fiable.</li>
        <li>Le service public <em>DossierFacile</em> propose aussi de constituer un dossier de location numérique sécurisé.</li>
      </ul>` },
    { id: 'poids', h2: 'Garder un fichier léger', html: `
      <p>Les photos de smartphone sont lourdes : un dossier de 8 photos peut dépasser 20 Mo. Après création, utilisez <a href="compresser-pdf.html">Compresser un PDF</a> (qualité Haute ou Moyenne) pour descendre sous la limite d'e-mail, tout en vérifiant que les chiffres restent lisibles.</p>` },
  ],
  faq: [
    ['Puis-je mélanger photos et PDF ?', "Oui. L'outil accepte à la fois des images (JPG, PNG) et des PDF, et les assemble dans l'ordre que vous choisissez."],
    ['Les photos sont-elles envoyées quelque part ?', "Non. Tout est traité dans votre navigateur ; vos pièces d'identité et justificatifs ne quittent pas votre appareil."],
    ['Combien de photos puis-je ajouter ?', "Il n'y a pas de limite imposée par le site, seulement la mémoire de votre appareil."],
  ],
  related: ['guide-signer-contrat-location-pdf.html', 'guide-reduire-taille-pdf-email.html', 'guide-fusionner-cv-lettre-motivation-pdf.html'],
},
{
  file: 'guide-signer-pdf-sans-imprimer.html',
  cat: 'signature',
  short: 'Signer un PDF sans l\'imprimer',
  title: 'Comment signer un PDF sans l\'imprimer ni le scanner',
  desc: "Signer un document PDF sans imprimante ni scanner : trois méthodes (dessin, texte, image), sur ordinateur et téléphone, et ce qu'il faut savoir sur la valeur de la signature.",
  h1: "Signer un PDF sans l'imprimer ni le scanner",
  lead: "Imprimer, signer à la main, scanner puis renvoyer : une perte de temps. On peut signer un PDF directement à l'écran en moins d'une minute, gratuitement. Voici comment faire et comment bien choisir sa méthode.",
  tool: ['signer-pdf.html', 'Signer mon PDF'],
  also: ['signer-pdf-telephone.html'],
  sections: [
    { id: 'methodes', h2: 'Trois façons de créer sa signature', html: `
      <ol>
        <li><strong>La dessiner</strong> à la souris, au pavé tactile ou au doigt sur un téléphone. C'est la plus ressemblante à votre signature habituelle.</li>
        <li><strong>La taper</strong> : vous écrivez votre nom et choisissez un style manuscrit. Pratique si vous signez au clavier.</li>
        <li><strong>L'importer</strong> : signez une feuille blanche, prenez-la en photo et importez l'image. L'outil rend automatiquement le fond blanc transparent.</li>
      </ol>` },
    { id: 'etapes', h2: 'Signer en 4 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="signer-pdf.html">Signer un PDF</a> et choisissez votre document.</li>
        <li>Créez votre signature (dessin, texte ou image) puis validez : elle apparaît tout de suite sur la page.</li>
        <li><strong>Faites-la glisser</strong> à l'endroit voulu et ajustez la taille avec le point bleu. Ajoutez la date avec l'outil « Date ».</li>
        <li>Téléchargez le PDF signé. L'original n'est pas modifié.</li>
      </ol>
      <p>Sur téléphone, c'est identique : voir notre page <a href="signer-pdf-telephone.html">Signer un PDF sur téléphone</a>.</p>` },
    { id: 'valeur', h2: 'Quelle valeur a cette signature ?', html: `
      <p>Une signature insérée sur un PDF est une <strong>signature électronique simple</strong>. Elle convient à la majorité des documents courants : devis, formulaires, lettres, accords entre particuliers, autorisations. Pour des actes importants ou lorsque la loi ou le destinataire l'exige, une signature « avancée » ou « qualifiée », via un prestataire de confiance qui vérifie l'identité des signataires, offre une preuve plus solide. Ce guide est informatif et ne remplace pas un conseil juridique.</p>` },
    { id: 'securite', h2: 'Protéger sa signature', html: `
      <ul>
        <li><strong>Ne diffusez pas l'image de votre signature</strong> : une image de signature peut être réutilisée.</li>
        <li>Ajoutez la <strong>date</strong> et le lieu près de la signature.</li>
        <li>Dans cet outil, votre signature <strong>reste sur votre appareil</strong> et n'est jamais envoyée à un serveur.</li>
        <li>Gardez une copie du PDF signé et l'e-mail d'envoi.</li>
      </ul>` },
    { id: 'pratique', h2: 'Cas pratiques', html: `
      <ul>
        <li><a href="guide-signer-contrat-location-pdf.html">Signer un contrat de location</a></li>
        <li><a href="guide-remplir-formulaire-administratif-pdf.html">Remplir et signer un formulaire administratif</a></li>
        <li>Plusieurs pages à parapher : collez la même signature (ou vos initiales) sur chaque page.</li>
      </ul>` },
  ],
  faq: [
    ['Puis-je signer un PDF gratuitement ?', "Oui, sans inscription ni limite de tâches : le site est gratuit."],
    ["Puis-je modifier ma signature après l'avoir placée ?", "Tant que vous n'avez pas téléchargé le PDF, vous pouvez la déplacer, la redimensionner ou la supprimer."],
    ['Est-ce que ça marche sur Mac, Windows, iPhone et Android ?', "Oui, dans n'importe quel navigateur récent (Chrome, Safari, Firefox, Edge)."],
    ['Mon document est-il stocké ?', "Non. Il est traité dans votre navigateur et n'est jamais envoyé sur un serveur."],
  ],
  related: ['guide-signer-contrat-location-pdf.html', 'guide-remplir-formulaire-administratif-pdf.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-extraire-pages-pdf.html',
  cat: 'pages',
  short: 'Extraire une ou plusieurs pages d\'un PDF',
  title: 'Comment extraire une page d\'un PDF (ou plusieurs) gratuitement',
  desc: "Extraire une page ou un groupe de pages d'un PDF, ou couper un long document en plusieurs fichiers : méthode simple, sans logiciel, en quelques clics.",
  h1: 'Comment extraire une page d\'un PDF',
  lead: "Un relevé de 40 pages dont vous n'avez besoin que d'une ? Un scan qui regroupe plusieurs documents ? Voici comment isoler les pages utiles en quelques secondes, sans installer de logiciel.",
  tool: ['diviser-pdf.html', 'Extraire mes pages'],
  also: ['organiser-pdf.html'],
  sections: [
    { id: 'etapes', h2: 'Extraire des pages en 3 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="diviser-pdf.html">Diviser un PDF</a> et choisissez votre fichier. Il reste sur votre appareil.</li>
        <li>Choisissez « Extraire des pages » et saisissez les numéros : <code>3</code> pour une seule page, <code>2-5</code> pour une plage, <code>1, 4, 8-10</code> pour un mélange.</li>
        <li>Cliquez sur « Diviser le PDF » : un nouveau PDF ne contenant que ces pages est téléchargé. L'original n'est pas modifié.</li>
      </ol>` },
    { id: 'plusieurs', h2: 'Couper un PDF en plusieurs fichiers', html: `
      <p>Pour séparer un document en parties égales (par exemple un fichier par page, ou un fichier toutes les 2 pages), choisissez « Séparer en plusieurs fichiers » et indiquez le nombre de pages par fichier. Vous récupérez une archive ZIP contenant tous les fichiers, nommés dans l'ordre.</p>
      <p>Si vos documents sont de longueurs différentes (un scan qui regroupe un contrat de 6 pages, une facture de 1 page…), extrayez plutôt chaque groupe avec sa plage de pages.</p>` },
    { id: 'ordre', h2: 'Changer l\'ordre en extrayant', html: `
      <p>Les pages sont reprises dans l'ordre que vous saisissez : <code>5, 1-3</code> crée un PDF qui commence par la page 5. Pour déplacer, pivoter ou supprimer visuellement des pages, utilisez plutôt <a href="organiser-pdf.html">Pivoter et réorganiser</a>.</p>` },
    { id: 'conseils', h2: 'Bon à savoir', html: `
      <ul>
        <li>Le texte et les images des pages extraites restent identiques, sans perte de qualité.</li>
        <li>Si un PDF est protégé par un mot de passe, il faut d'abord retirer la protection.</li>
        <li>Pour envoyer le résultat par e-mail, pensez à <a href="guide-reduire-taille-pdf-email.html">réduire sa taille</a> si nécessaire.</li>
      </ul>` },
  ],
  faq: [
    ["Comment extraire une seule page d'un PDF ?", "Dans l'outil Diviser un PDF, saisissez le numéro de la page (par exemple 7) puis téléchargez le nouveau PDF."],
    ["Le PDF d'origine est-il modifié ?", "Non. Vous obtenez un nouveau fichier ; votre document de départ reste intact."],
    ["Y a-t-il une limite de pages ?", "Aucune limite fixée par le site : le traitement se fait sur votre appareil, la limite dépend donc surtout de sa mémoire."],
  ],
  related: ['guide-reduire-taille-pdf-email.html', 'guide-fusionner-cv-lettre-motivation-pdf.html'],
},
{
  file: 'guide-convertir-pdf-en-jpg.html',
  cat: 'convertir',
  short: 'Convertir un PDF en image JPG ou PNG',
  title: 'Comment convertir un PDF en JPG ou en PNG (gratuit, sans logiciel)',
  desc: "Transformer les pages d'un PDF en images JPG ou PNG : quel format choisir, quelle qualité (dpi), comment télécharger toutes les pages d'un coup.",
  h1: 'Comment convertir un PDF en JPG',
  lead: "Une page de PDF à publier sur un site, à insérer dans une présentation ou à envoyer par messagerie ? Voici comment la transformer en image en quelques clics, directement dans votre navigateur.",
  tool: ['pdf-en-jpg.html', 'Convertir mon PDF en images'],
  sections: [
    { id: 'etapes', h2: 'Convertir un PDF en images en 3 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="pdf-en-jpg.html">PDF en JPG</a> et choisissez votre PDF. Il reste sur votre appareil.</li>
        <li>Choisissez le format (JPG ou PNG) et la qualité.</li>
        <li>Cliquez sur « Convertir en images » : chaque page apparaît, à télécharger une par une ou toutes ensemble dans un ZIP.</li>
      </ol>` },
    { id: 'format', h2: 'JPG ou PNG : lequel choisir ?', html: `
      <ul>
        <li><strong>JPG</strong> : fichiers légers, idéal pour les photos, l'e-mail et les réseaux sociaux.</li>
        <li><strong>PNG</strong> : sans perte, plus net pour le texte, les tableaux et les schémas, mais plus lourd.</li>
      </ul>
      <p>En cas de doute, prenez le JPG pour partager, et le PNG si vous devez zoomer ou réutiliser l'image dans un document.</p>` },
    { id: 'qualite', h2: 'Quelle qualité (dpi) ?', html: `
      <p>Le « dpi » indique la finesse de l'image. <strong>100 dpi</strong> donne un fichier léger pour un aperçu. <strong>150 dpi</strong> convient à l'écran et au partage. <strong>300 dpi</strong> est préférable pour imprimer ou lire de petits caractères, mais les images sont environ quatre fois plus lourdes.</p>` },
    { id: 'conseils', h2: 'Et dans l\'autre sens ?', html: `
      <p>Pour regrouper des images dans un PDF, utilisez <a href="jpg-en-pdf.html">JPG en PDF</a>. Le texte d'une page convertie en image n'est plus sélectionnable : gardez votre PDF d'origine.</p>` },
  ],
  faq: [
    ["Comment convertir toutes les pages d'un PDF en JPG ?", "L'outil convertit chaque page : vous pouvez ensuite télécharger toutes les images d'un coup dans une archive ZIP."],
    ["La qualité est-elle réduite ?", "En PNG, il n'y a aucune perte. En JPG, une légère compression est appliquée, à peine visible en 150 dpi."],
    ["Mon PDF est-il envoyé sur un serveur ?", "Non, la conversion se fait dans votre navigateur."],
  ],
  related: ['guide-photos-justificatifs-pdf-dossier-location.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-numeroter-pages-pdf.html',
  cat: 'pages',
  short: 'Numéroter les pages d\'un PDF',
  title: 'Comment numéroter les pages d\'un PDF (gratuit, en ligne)',
  desc: "Ajouter des numéros de page à un PDF : position, format (1/10, Page 1 sur 10), page de garde non numérotée, numéro de départ. Sans logiciel.",
  h1: 'Comment numéroter les pages d\'un PDF',
  lead: "Mémoire, dossier de candidature, contrat, documents fusionnés : un PDF sans numéros est difficile à citer. Voici comment les ajouter rapidement, sans Word ni Acrobat.",
  tool: ['numeroter-pages-pdf.html', 'Numéroter mon PDF'],
  also: ['organiser-pdf.html'],
  sections: [
    { id: 'etapes', h2: 'Ajouter les numéros en 3 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="numeroter-pages-pdf.html">Numéroter les pages</a> et choisissez votre PDF.</li>
        <li>Choisissez la position, le format et la taille. Un aperçu du format est donné dans la liste.</li>
        <li>Cliquez sur « Numéroter le PDF » et téléchargez le résultat.</li>
      </ol>` },
    { id: 'garde', h2: 'Ne pas numéroter la page de garde', html: `
      <p>Cochez « Ne pas numéroter la première page » : la page de garde reste vierge et la deuxième page porte le numéro de départ que vous avez choisi (1 par défaut). Vous pouvez aussi démarrer à un autre numéro, par exemple 5 si votre document est la suite d'un autre.</p>` },
    { id: 'format', h2: 'Quel format choisir ?', html: `
      <ul>
        <li><strong>1</strong> : sobre, pour un document court.</li>
        <li><strong>1 / 10</strong> : pratique pour vérifier que rien ne manque.</li>
        <li><strong>Page 1 sur 10</strong> : classique pour les documents administratifs.</li>
      </ul>
      <p>En bas à droite ou au centre, le numéro gêne rarement la lecture. Pensez à <a href="fusionner-pdf.html">fusionner</a> vos fichiers avant de numéroter, pour obtenir une numérotation continue.</p>` },
  ],
  faq: [
    ["Comment numéroter les pages d'un PDF sans Word ?", "Utilisez l'outil Numéroter les pages : il ajoute les numéros directement sur le PDF, sans passer par un traitement de texte."],
    ["Peut-on numéroter un PDF fusionné ?", "Oui. Fusionnez d'abord vos fichiers, puis numérotez le PDF obtenu pour avoir une numérotation continue."],
    ["Le numéro peut-il être retiré ?", "Il est incrusté dans la page. Gardez donc votre fichier d'origine."],
  ],
  related: ['guide-fusionner-cv-lettre-motivation-pdf.html', 'guide-extraire-pages-pdf.html'],
},
{
  file: 'guide-filigrane-pdf-pieces-identite.html',
  cat: 'demarches',
  short: 'Ajouter un filigrane sur un PDF ou une pièce d\'identité',
  title: 'Comment ajouter un filigrane sur un PDF (et protéger une pièce d\'identité)',
  desc: "Ajouter un filigrane CONFIDENTIEL, COPIE ou personnalisé sur un PDF : couleur, opacité, diagonale. Conseils pour protéger une copie de pièce d'identité.",
  h1: 'Comment ajouter un filigrane sur un PDF',
  lead: "Un filigrane indique le statut d'un document (brouillon, confidentiel) ou limite sa réutilisation. Voici comment l'ajouter à toutes les pages, et comment protéger une copie de pièce d'identité.",
  tool: ['filigrane-pdf.html', 'Ajouter un filigrane'],
  sections: [
    { id: 'etapes', h2: 'Ajouter un filigrane en 3 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="filigrane-pdf.html">Filigrane PDF</a> et choisissez votre document.</li>
        <li>Saisissez le texte, puis réglez la couleur, l'opacité et l'orientation (en diagonale ou horizontale).</li>
        <li>Cliquez sur « Ajouter le filigrane » et téléchargez le fichier.</li>
      </ol>` },
    { id: 'identite', h2: 'Protéger une copie de pièce d\'identité', html: `
      <p>Quand vous envoyez une copie de carte d'identité (location, banque, inscription), évitez qu'elle soit réutilisée : écrivez en filigrane l'objet, le destinataire et la date, par exemple « Copie réservée à l'agence Dupont – dossier de location – 5/12/2026 ». Choisissez une opacité assez forte pour que le texte soit visible, mais sans masquer les informations utiles.</p>
      <p>Si votre pièce est une photo, <a href="jpg-en-pdf.html">convertissez-la d'abord en PDF</a>, puis ajoutez le filigrane. Vous pouvez aussi regrouper vos justificatifs dans <a href="guide-photos-justificatifs-pdf-dossier-location.html">un seul fichier</a>.</p>` },
    { id: 'limites', h2: 'Ce qu\'un filigrane ne fait pas', html: `
      <p>C'est un moyen de dissuasion, pas une protection absolue : il n'empêche ni la copie ni la lecture du document. Pour un document très sensible, limitez simplement ce que vous envoyez.</p>` },
  ],
  faq: [
    ["Comment mettre CONFIDENTIEL sur un PDF ?", "Dans l'outil Filigrane PDF, saisissez CONFIDENTIEL, choisissez la couleur et l'opacité, puis téléchargez le nouveau PDF."],
    ["Le filigrane apparaît-il sur toutes les pages ?", "Oui, il est appliqué à chaque page du document."],
    ["Peut-on enlever le filigrane après coup ?", "Non, pas simplement : il est incrusté dans la page. Conservez votre original."],
  ],
  related: ['guide-photos-justificatifs-pdf-dossier-location.html', 'guide-signer-pdf-sans-imprimer.html'],
},
{
  file: 'guide-supprimer-page-pdf.html',
  cat: 'pages',
  short: 'Supprimer une page d\'un PDF',
  title: 'Comment supprimer une page d\'un PDF (gratuit, sans logiciel)',
  desc: "Supprimer une ou plusieurs pages d'un PDF en ligne : page blanche, annexe ou information à ne pas partager. Étapes, vérifications avant envoi et astuces.",
  h1: 'Comment supprimer une page d\'un PDF',
  lead: "Une page blanche en fin de scan, une annexe inutile, un relevé qui contient plus d'informations que nécessaire : retirer une page d'un PDF prend moins d'une minute, directement dans votre navigateur, sans installer de logiciel ni créer de compte.",
  tool: ['supprimer-page-pdf.html', 'Supprimer une page maintenant'],
  also: ['organiser-pdf.html'],
  sections: [
    { id: 'etapes', h2: 'Supprimer une page en 4 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="supprimer-page-pdf.html">Supprimer une page d'un PDF</a> et choisissez votre fichier. Il reste sur votre appareil : rien n'est envoyé sur un serveur.</li>
        <li>Repérez la page à retirer dans les miniatures. Sur ordinateur, passez la souris dessus ; sur téléphone, touchez-la.</li>
        <li>Cliquez sur « Supprimer cette page ». Elle est grisée. Vous pouvez recommencer pour d'autres pages, ou la restaurer d'un clic si vous vous êtes trompé.</li>
        <li>Cliquez sur « Télécharger le PDF ». Les pages grisées n'apparaissent plus dans le nouveau fichier.</li>
      </ol>
      <p>Votre fichier d'origine n'est pas modifié : le résultat est téléchargé comme un nouveau document. Il faut simplement conserver au moins une page.</p>` },
    { id: 'cas', h2: 'Les cas où cela sert vraiment', html: `
      <ul>
        <li><strong>La page blanche d'un scan</strong> : beaucoup de scanners ajoutent une page vide quand on numérise en recto-verso.</li>
        <li><strong>La page de garde ou la page de publicité</strong> d'un document que vous voulez transmettre sans elle.</li>
        <li><strong>Une page contenant des informations inutiles</strong> au destinataire : par exemple le relevé d'un mois en trop dans un lot de justificatifs, ou l'annexe qui ne concerne pas le dossier.</li>
        <li><strong>Un doublon</strong> glissé par erreur lors d'une <a href="fusionner-pdf.html">fusion de plusieurs fichiers</a>.</li>
      </ul>` },
    { id: 'verifier', h2: 'Vérifier avant d\'envoyer', html: `
      <p>Une fois le fichier téléchargé, ouvrez-le et faites défiler toutes les pages. Contrôlez trois choses :</p>
      <ul>
        <li>Le nombre de pages correspond à ce que vous attendiez.</li>
        <li>Les renvois du type « voir page 7 » ou le sommaire ne sont pas décalés. Supprimer une page ne met pas à jour un sommaire écrit à la main.</li>
        <li>Si le document était numéroté, la numérotation a un trou. Dans ce cas, vous pouvez la <a href="guide-numeroter-pages-pdf.html">refaire proprement</a> sur le fichier final, à condition que l'ancien numéro ne soit pas déjà imprimé dans la page.</li>
      </ul>
      <p>Si vous avez retiré une page pour des raisons de confidentialité, gardez à l'esprit que seul le fichier téléchargé est concerné : l'original, lui, contient toujours la page. Évitez de l'envoyer par erreur.</p>` },
    { id: 'alternatives', h2: 'Supprimer, extraire, réorganiser : que choisir ?', html: `
      <p>Les trois outils se ressemblent, mais le bon choix dépend de ce que vous voulez garder :</p>
      <ul>
        <li><strong>Vous voulez enlever quelques pages</strong> et garder le reste : l'outil de suppression suffit.</li>
        <li><strong>Vous voulez garder seulement quelques pages</strong> et jeter le reste : il est plus rapide d'<a href="guide-extraire-pages-pdf.html">extraire ces pages</a> avec l'outil <a href="diviser-pdf.html">Diviser un PDF</a>.</li>
        <li><strong>Vous voulez aussi changer l'ordre ou redresser une page</strong> : utilisez <a href="organiser-pdf.html">Pivoter et réorganiser</a>, qui permet de supprimer en même temps.</li>
      </ul>
      <p>Si le but est de cacher une phrase ou un montant plutôt qu'une page entière, l'éditeur de <a href="modifier-pdf.html">Modifier un PDF</a> propose de masquer une zone. Ce n'est pas la même chose que de retirer une page : vérifiez toujours le résultat avant de partager.</p>` },
  ],
  faq: [
    ["Peut-on supprimer plusieurs pages d'un coup ?", "Oui. Marquez toutes les pages à retirer avant de cliquer sur « Télécharger le PDF ». Seule contrainte : conserver au moins une page."],
    ["Puis-je annuler une suppression ?", "Tant que vous n'avez pas téléchargé le fichier, oui : cliquez de nouveau sur la page grisée pour la restaurer. Une fois le PDF téléchargé, votre original reste intact, vous pouvez donc recommencer."],
    ["La qualité du reste du document change-t-elle ?", "Non. Les autres pages gardent leur mise en page et leur contenu ; seules les pages retirées disparaissent."],
    ["Faut-il installer un logiciel ou créer un compte ?", "Non. L'outil fonctionne dans le navigateur, sur ordinateur comme sur téléphone, et vos fichiers ne quittent pas votre appareil."],
  ],
  related: ['guide-extraire-pages-pdf.html', 'guide-fusionner-cv-lettre-motivation-pdf.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-signer-devis-bon-pour-accord-pdf.html',
  cat: 'signature',
  short: 'Signer un devis « bon pour accord » en PDF',
  title: 'Signer un devis en PDF : « bon pour accord » sans imprimer',
  desc: "Signer un devis reçu en PDF et le renvoyer : ajouter la mention « bon pour accord », la date et votre signature à l'écran, vérifier le document et garder une preuve.",
  h1: 'Signer un devis en PDF avec la mention « bon pour accord »',
  lead: "Un artisan ou un prestataire vous envoie un devis en PDF et demande de le renvoyer signé ? Inutile d'imprimer : vous pouvez ajouter votre signature, la date et la mention « bon pour accord » directement sur le fichier, puis le renvoyer par e-mail.",
  tool: ['signer-pdf.html', 'Signer mon devis'],
  also: ['modifier-pdf.html'],
  sections: [
    { id: 'avant', h2: 'Avant de signer : relire le devis', html: `
      <p>Une signature sur un devis vaut en général acceptation de ce qui est écrit. Prenez donc cinq minutes avant de cliquer :</p>
      <ul>
        <li>Vérifiez que la <strong>description des travaux ou de la prestation</strong> correspond à ce dont vous avez parlé.</li>
        <li>Contrôlez les <strong>prix, la TVA et le total</strong>, ainsi que les conditions de paiement (acompte, échéances).</li>
        <li>Repérez les <strong>dates</strong> : durée de validité du devis, délai de réalisation annoncé.</li>
        <li>Lisez les conditions générales jointes, souvent en dernière page.</li>
      </ul>
      <p>Si un point vous gêne, demandez un devis corrigé plutôt que de signer en espérant arranger les choses plus tard.</p>` },
    { id: 'etapes', h2: 'Signer le devis en 5 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="signer-pdf.html">Signer un PDF</a> et choisissez le devis reçu. Le fichier reste dans votre navigateur.</li>
        <li>Créez votre signature : dessinez-la, tapez votre nom ou importez une photo de votre signature (voir <a href="guide-signer-pdf-sans-imprimer.html">les trois méthodes</a>).</li>
        <li>Placez-la dans l'encadré prévu, souvent intitulé « Signature du client » ou « Bon pour accord », en bas de la dernière page.</li>
        <li>Avec l'outil de texte, écrivez la mention demandée, par exemple « Bon pour accord », puis la date et, si le devis le prévoit, le lieu. Rapprochez ces éléments de la signature.</li>
        <li>Téléchargez le PDF signé et contrôlez-le en entier avant de l'envoyer.</li>
      </ol>
      <p>Le devis d'origine n'est pas modifié : vous obtenez un nouveau fichier. Si le devis compte plusieurs pages et que le prestataire demande de les parapher, collez vos initiales ou votre signature en réduit au bas de chaque page.</p>` },
    { id: 'mention', h2: 'La mention manuscrite : à quoi faut-il faire attention ?', html: `
      <p>Beaucoup de devis demandent « la date, la signature et la mention Bon pour accord ». Faites exactement ce qui est écrit dans le document, sans reformuler. Certains devis (travaux, démarchage, contrats particuliers) imposent des mentions précises ou un formulaire de rétractation : ces règles dépendent du type de contrat et ne sont pas du ressort d'un simple outil de signature.</p>
      <p>En cas de doute sur ce que vous êtes tenu d'écrire, ou sur la forme de signature acceptée, posez la question au prestataire. Pour les cas sensibles, rapprochez-vous d'une association de consommateurs ou d'un professionnel du droit. Ce guide est informatif et ne remplace pas un conseil juridique.</p>` },
    { id: 'envoi', h2: 'Renvoyer le devis et garder une preuve', html: `
      <ul>
        <li><strong>Nommez le fichier clairement</strong> : devis-nom-du-prestataire-signe.pdf est plus lisible que « scan0042 ».</li>
        <li>Si le fichier est trop lourd pour la messagerie, <a href="guide-reduire-taille-pdf-email.html">réduisez sa taille</a> avant l'envoi.</li>
        <li>Envoyez-le <strong>depuis votre adresse habituelle</strong> et conservez le message envoyé : il montre la date de l'envoi.</li>
        <li>Gardez sur votre appareil une copie du devis signé, ainsi que la version d'origine reçue.</li>
        <li>Demandez au prestataire de confirmer la réception ou de vous renvoyer le devis contresigné.</li>
      </ul>` },
    { id: 'telephone', h2: 'Signer depuis son téléphone', html: `
      <p>Le devis arrive souvent en pièce jointe d'un e-mail ou d'un SMS, et vous n'êtes pas devant un ordinateur. Pas de problème : l'outil fonctionne dans le navigateur du téléphone. Enregistrez d'abord la pièce jointe sur l'appareil, ouvrez la page de l'outil, choisissez le fichier, puis signez du bout du doigt. Pour un résultat net, tournez le téléphone en mode paysage au moment de dessiner la signature et zoomez sur la page avant de la placer. Le détail est dans la page <a href="signer-pdf-telephone.html">Signer un PDF sur téléphone</a>.</p>
      <p>Après le téléchargement, le PDF signé se trouve dans les téléchargements du téléphone : joignez-le à votre réponse depuis la messagerie, en vérifiant bien le nom du fichier.</p>` },
    { id: 'plusieurs', h2: 'Un devis, plusieurs pages, plusieurs signataires', html: `
      <p>Certains devis demandent deux signatures, par exemple celle de chaque membre d'un couple, ou celle du client et celle du prestataire. Le plus simple : le premier signataire place sa signature et envoie le PDF au suivant, qui la rajoute sur le fichier reçu, à l'endroit prévu. Chacun télécharge ensuite le dernier fichier : celui-ci doit contenir toutes les signatures. Évitez de faire signer des copies séparées, qui compliquent le suivi.</p>
      <p>Si le devis est accompagné de pièces annexes (plan, fiche technique, conditions générales) que vous souhaitez renvoyer en un seul envoi, vous pouvez les <a href="fusionner-pdf.html">rassembler dans un seul PDF</a> avant de signer. Vérifiez alors l'ordre des pages et que la page de signature reste bien lisible.</p>` },
    { id: 'erreurs', h2: 'Les petites erreurs à éviter', html: `
      <ul>
        <li><strong>Signer sur la mauvaise page</strong> : l'encadré de signature est parfois sur l'avant-dernière page.</li>
        <li><strong>Couvrir du texte</strong> : une signature trop grande peut masquer une ligne importante. Réduisez-la avec la poignée de redimensionnement.</li>
        <li><strong>Oublier la date</strong>, alors qu'elle sert à dater votre accord par rapport à la durée de validité du devis.</li>
        <li><strong>Envoyer la mauvaise version</strong> : vérifiez que le fichier joint est bien celui qui contient votre signature.</li>
        <li><strong>Laisser traîner l'image de sa signature</strong> : ne la diffusez pas, une image peut être réutilisée.</li>
      </ul>
      <p>Pour un devis que vous émettez vous-même et qu'un client doit signer, vous pouvez aussi corriger une faute ou un montant dans votre fichier avec <a href="modifier-pdf.html">Modifier un PDF</a> avant de l'envoyer. Les devis élevés ou à enjeu important méritent parfois une signature électronique via un prestataire spécialisé, plus solide en cas de litige.</p>` },
  ],
  faq: [
    ["Un devis signé en PDF est-il valable ?", "Une signature posée sur un PDF est une signature électronique simple, couramment acceptée pour les devis. Si le prestataire ou la situation exige un niveau de preuve plus élevé, il vous l'indiquera. En cas de doute, demandez-lui avant de signer."],
    ["Dois-je écrire « bon pour accord » à la main ?", "Écrivez la mention telle qu'elle est demandée sur le devis. Sur un PDF, vous pouvez la taper avec l'outil de texte. Si le prestataire exige une mention manuscrite précise, dites-le lui : il vous indiquera ce qu'il accepte."],
    ["Puis-je modifier le devis avant de le signer ?", "Ce n'est pas une bonne idée : modifier un document qui n'est pas le vôtre peut créer un litige. Demandez plutôt un devis corrigé au prestataire."],
    ["Mon devis est-il envoyé quelque part pendant la signature ?", "Non. Le fichier est traité dans votre navigateur et n'est jamais envoyé sur un serveur du site."],
  ],
  related: ['guide-signer-pdf-sans-imprimer.html', 'guide-signer-contrat-location-pdf.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-pivoter-page-pdf.html',
  cat: 'pages',
  short: 'Faire pivoter une page d\'un PDF (scan à l\'envers ou couché)',
  title: "Comment faire pivoter une page d'un PDF (gratuit, en ligne)",
  desc: "Une page de PDF est couchée ou à l'envers après un scan ? Pivotez une seule page ou tout le document, vérifiez le résultat et enregistrez un fichier bien orienté.",
  h1: "Faire pivoter une page d'un PDF, ou tout le document",
  lead: "Vous ouvrez un PDF et une page est couchée sur le côté ou la tête en bas ? Pas besoin de rescanner : vous pouvez tourner uniquement cette page, ou tout le document, puis enregistrer un nouveau fichier. Voici comment faire, dans quel sens tourner et quels pièges éviter.",
  tool: ['organiser-pdf.html', 'Pivoter mes pages'],
  sections: [
    { id: 'pourquoi', h2: 'Pourquoi une page de PDF est-elle mal orientée ?', html: `
      <p>Le problème vient presque toujours de la façon dont le document a été créé. Quelques cas courants :</p>
      <ul>
        <li><strong>Le scanner d'une imprimante multifonction</strong> a numérisé une feuille posée à l'envers ou dans le mauvais sens dans le chargeur automatique.</li>
        <li><strong>Une photo de document</strong> prise en tenant le téléphone à l'horizontale puis convertie en PDF : la page apparaît couchée.</li>
        <li><strong>Un document mélangeant portrait et paysage</strong> (un tableau large au milieu d'un courrier, par exemple) dont certaines pages ont été tournées et d'autres non.</li>
        <li><strong>Un assemblage de plusieurs fichiers</strong> venant de sources différentes, où une seule pièce est restée dans le mauvais sens.</li>
      </ul>
      <p>Dans tous ces cas, le contenu est correct : seule l'orientation d'affichage de la page est à corriger.</p>` },
    { id: 'etapes', h2: 'Pivoter une ou plusieurs pages en 4 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="organiser-pdf.html">Pivoter et réorganiser</a> et choisissez votre PDF. Il reste dans votre navigateur et n'est envoyé nulle part.</li>
        <li>Les pages s'affichent en <strong>miniatures</strong>. Repérez celles qui sont mal orientées : sur chacune, un bouton ↺ tourne la page vers la gauche, un bouton ↻ vers la droite.</li>
        <li>Cliquez autant de fois que nécessaire. Un clic correspond à un quart de tour ; deux clics retournent une page qui était à l'envers. La miniature se met à jour immédiatement, ce qui permet de vérifier avant d'enregistrer.</li>
        <li>Si c'est tout le document qui est couché, le bouton « Tout pivoter » évite de traiter chaque page. Cliquez ensuite sur « Télécharger le PDF ».</li>
      </ol>
      <p>Le fichier d'origine n'est pas modifié : vous obtenez un nouveau PDF. Le texte et les images ne sont pas retouchés, seule l'orientation de chaque page change.</p>` },
    { id: 'sens', h2: 'Dans quel sens tourner la page ?', html: `
      <p>Un petit repère évite de tâtonner :</p>
      <ul>
        <li>Le <strong>haut du texte est à gauche</strong> de l'écran : tournez vers la droite (↻).</li>
        <li>Le <strong>haut du texte est à droite</strong> : tournez vers la gauche (↺).</li>
        <li>Le texte est <strong>la tête en bas</strong> : deux quarts de tour, dans le sens que vous voulez.</li>
      </ul>
      <p>Si vous vous trompez, il suffit de cliquer dans l'autre sens : tant que vous n'avez pas téléchargé le fichier, rien n'est définitif. Servez-vous des miniatures pour confirmer que le texte se lit bien de gauche à droite et de haut en bas.</p>` },
    { id: 'mixte', h2: 'Documents mêlant portrait et paysage', html: `
      <p>Certains documents contiennent volontairement des pages en paysage : un plan, un tableau, un planning. Ne tournez pas une page paysage qui se lit déjà normalement : elle est correctement orientée, même au milieu de pages en portrait.</p>
      <p>Posez-vous la question du lecteur : celui qui ouvrira le fichier doit pouvoir lire chaque page sans incliner son écran. Pour un dossier destiné à une administration, un bailleur ou un recruteur, mieux vaut que chaque page soit lisible directement, quitte à tourner celles qui sont couchées.</p>` },
    { id: 'apres', h2: 'Ce qu\'on fait souvent juste après', html: `
      <p>Le pivotement va rarement seul. Dans le même outil, vous pouvez aussi :</p>
      <ul>
        <li><strong>Remettre les pages dans le bon ordre</strong> en les faisant glisser, ou avec les flèches ◀ ▶ sur téléphone. Le bouton « Inverser l'ordre » retourne tout le document, pratique quand un scan s'est fait en commençant par la dernière page.</li>
        <li><strong>Retirer une page blanche ou en double</strong> avec la corbeille. Le guide <a href="guide-supprimer-page-pdf.html">Supprimer une page d'un PDF</a> détaille le principe, et un bouton permet de restaurer une page supprimée par erreur.</li>
        <li><strong>Garder seulement certaines pages</strong> : voir <a href="guide-extraire-pages-pdf.html">Extraire des pages d'un PDF</a>.</li>
        <li><strong>Ajouter ensuite les numéros de page</strong> une fois l'ordre définitif, avec l'outil <a href="numeroter-pages-pdf.html">Numéroter les pages</a>.</li>
      </ul>
      <p>Si le fichier est lourd après un scan, pensez à le <a href="compresser-pdf.html">compresser</a> avant de l'envoyer.</p>` },
    { id: 'verifier', h2: 'Vérifier le fichier avant de l\'envoyer', html: `
      <ul>
        <li><strong>Ouvrez le PDF téléchargé</strong> dans votre lecteur habituel et parcourez-le de la première à la dernière page : c'est ce que verra le destinataire.</li>
        <li><strong>Contrôlez les signatures et annotations</strong> si le document en contenait : elles doivent suivre la page et rester lisibles.</li>
        <li><strong>Renommez le fichier</strong> de façon claire pour ne pas confondre l'ancienne et la nouvelle version, par exemple en ajoutant « redresse » à la fin du nom.</li>
        <li><strong>Gardez l'original</strong> tant que vous n'êtes pas sûr du résultat.</li>
      </ul>
      <p>Si vous avez photographié un document avec votre téléphone, vous pouvez aussi éviter le problème en amont : tournez les photos avant de <a href="jpg-en-pdf.html">les convertir en PDF</a>. Le guide sur le <a href="guide-photos-justificatifs-pdf-dossier-location.html">regroupement de justificatifs photographiés</a> donne des conseils de prise de vue.</p>` },
  ],
  faq: [
    ["Peut-on tourner une seule page sans toucher aux autres ?", "Oui. Chaque page a ses propres boutons de rotation sous sa miniature : seule celle sur laquelle vous cliquez est tournée."],
    ["Le texte du PDF reste-t-il sélectionnable après la rotation ?", "Oui. La rotation change seulement l'orientation d'affichage de la page, le contenu n'est pas converti en image."],
    ["Pourquoi mon lecteur PDF affiche-t-il la page bien alors que l'autre la montre de travers ?", "Certains lecteurs permettent de tourner l'affichage temporairement, sans modifier le fichier. Pour que la correction soit permanente et visible chez le destinataire, enregistrez un nouveau PDF avec la page tournée."],
    ["Mon fichier est-il envoyé sur un serveur ?", "Non. Le traitement se fait dans votre navigateur, le document ne quitte pas votre appareil."],
  ],
  related: ['guide-supprimer-page-pdf.html', 'guide-extraire-pages-pdf.html', 'guide-numeroter-pages-pdf.html'],
},
{
  file: 'guide-fusionner-plusieurs-pdf.html',
  cat: 'pages',
  short: 'Fusionner plusieurs PDF en un seul fichier',
  title: 'Comment fusionner plusieurs PDF en un seul (gratuit, en ligne)',
  desc: "Assemblez plusieurs PDF et images en un seul fichier, dans le bon ordre : étapes, vérifications avant l'envoi, poids du fichier et pièges à éviter.",
  h1: 'Fusionner plusieurs PDF en un seul document',
  lead: "Pour fusionner plusieurs PDF, il suffit de les ajouter dans un outil de fusion, de les mettre dans l'ordre voulu et de télécharger le fichier unique obtenu. Voici la marche à suivre, comment ajouter des photos au passage, et ce qu'il faut vérifier avant d'envoyer le résultat.",
  tool: ['fusionner-pdf.html', 'Fusionner mes PDF'],
  also: ['organiser-pdf.html'],
  sections: [
    { id: 'quand', h2: 'Quand a-t-on besoin de fusionner des PDF ?', html: `
      <p>Un seul fichier est souvent plus pratique qu'une pile de pièces jointes :</p>
      <ul>
        <li>un formulaire en ligne qui n'accepte <strong>qu'un seul document</strong> ;</li>
        <li>un <strong>dossier</strong> (candidature, location, inscription) où l'ordre des pièces compte ;</li>
        <li>une <strong>facture avec ses justificatifs</strong>, ou un rapport dont les chapitres ont été rédigés séparément ;</li>
        <li>l'archivage de documents qui vont ensemble, pour les retrouver d'un coup.</li>
      </ul>
      <p>Si l'organisme demande expressément un fichier par pièce, suivez sa consigne : ne fusionnez que lorsque c'est possible ou demandé.</p>` },
    { id: 'etapes', h2: 'Fusionner ses PDF en 5 étapes', html: `
      <ol>
        <li><strong>Rassemblez vos fichiers</strong> au même endroit (un dossier sur le bureau, ou le dossier « Téléchargements » de votre téléphone).</li>
        <li>Ouvrez l'outil <a href="fusionner-pdf.html">Fusionner des PDF</a> et déposez-y les fichiers, ou choisissez-les depuis votre appareil. Vous pouvez en ajouter d'autres ensuite avec « Ajouter des fichiers ».</li>
        <li><strong>Mettez-les dans l'ordre</strong> : faites glisser chaque fichier dans la liste, ou utilisez les flèches ↑ et ↓. Le PDF final suivra cet ordre, de haut en bas.</li>
        <li>Cliquez sur « Fusionner ». Le document est assemblé dans votre navigateur : vos fichiers ne sont pas envoyés sur un serveur.</li>
        <li>Téléchargez le résultat, puis <strong>ouvrez-le et feuilletez-le</strong> avant de l'utiliser.</li>
      </ol>
      <p>Le texte, les images et la mise en page de chaque page sont repris tels quels : la fusion ne retouche pas le contenu.</p>` },
    { id: 'images', h2: 'Ajouter des photos ou des scans au passage', html: `
      <p>L'outil accepte aussi des images JPG et PNG. Chaque image devient une page du PDF, ajustée au format A4. C'est pratique pour un document que vous n'avez qu'en photo : inutile de le convertir d'abord.</p>
      <p>Pour plusieurs photos à assembler avec soin (cadrage, lisibilité, ordre des pages), le guide <a href="guide-photos-justificatifs-pdf-dossier-location.html">Transformer ses photos de justificatifs en un seul PDF</a> donne des conseils de prise de vue. Si vous n'avez que des images, l'outil <a href="jpg-en-pdf.html">JPG en PDF</a> convient aussi.</p>` },
    { id: 'ordre', h2: 'Choisir l\'ordre des documents', html: `
      <p>Placez en premier ce que le lecteur doit voir tout de suite : la lettre d'accompagnement, la page de synthèse ou le formulaire principal. Les pièces justificatives viennent ensuite, dans l'ordre où elles sont citées ou demandées.</p>
      <p>Un petit réflexe : écrivez la liste des pièces attendues, puis cochez-les dans le PDF final. C'est le moyen le plus simple de ne rien oublier. Si une pièce a été oubliée, il suffit de relancer la fusion en ajoutant le fichier manquant.</p>` },
    { id: 'telephone', h2: 'Fusionner depuis un téléphone', html: `
      <p>L'outil fonctionne dans le navigateur d'un smartphone, sans application à installer. Quelques conseils pour éviter les mauvaises surprises :</p>
      <ul>
        <li>Choisissez vos fichiers depuis le gestionnaire de fichiers (« Fichiers » sur iPhone, « Téléchargements » sur Android) : les pièces jointes reçues par e-mail ou messagerie doivent d'abord être enregistrées sur l'appareil.</li>
        <li>Sur un petit écran, les flèches ↑ et ↓ sont plus fiables que le glisser-déposer pour changer l'ordre.</li>
        <li>Si vous assemblez beaucoup de pages ou de grosses photos, le téléphone peut manquer de mémoire : fusionnez alors par petits groupes, puis assemblez les résultats.</li>
      </ul>` },
    { id: 'exemples', h2: 'Trois situations concrètes', html: `
      <p><strong>Un dossier de candidature.</strong> Lettre, CV, diplômes : l'ordre compte et un seul fichier est souvent demandé. Le guide <a href="guide-fusionner-cv-lettre-motivation-pdf.html">Fusionner son CV et sa lettre de motivation</a> détaille ce cas.</p>
      <p><strong>Une facture et ses justificatifs.</strong> Mettez la facture en première page, puis les tickets ou bons de livraison photographiés. Le destinataire retrouve tout au même endroit, et vous n'avez qu'un fichier à archiver. Pensez à donner au fichier un nom qui permette de le retrouver des mois plus tard, avec la date et le nom du fournisseur.</p>
      <p><strong>Un dossier de location ou d'inscription.</strong> Les pièces sont souvent des photos prises à la volée. Redressez-les, vérifiez qu'elles sont lisibles, puis assemblez-les dans l'ordre demandé par l'annonce ou le formulaire. Les règles précises (pièces exigées, taille maximale) dépendent de chaque organisme : reportez-vous à sa notice ou à son site officiel.</p>` },
    { id: 'verifier', h2: 'Vérifier avant d\'envoyer', html: `
      <ul>
        <li><strong>Pages dans le bon sens</strong> : une page scannée couchée se corrige avec le guide <a href="guide-pivoter-page-pdf.html">Faire pivoter une page d'un PDF</a>.</li>
        <li><strong>Pages inutiles</strong> : blanches, en double ou hors sujet. Voir <a href="guide-supprimer-page-pdf.html">Supprimer une page d'un PDF</a>.</li>
        <li><strong>Lisibilité</strong> : zoomez sur les pièces issues de photos pour vérifier que les chiffres et les dates se lisent bien.</li>
        <li><strong>Nom du fichier</strong> : explicite, par exemple <code>Nom-Prenom-dossier-complet.pdf</code>, plutôt que <code>fusion(3).pdf</code>.</li>
        <li><strong>Poids</strong> : beaucoup de formulaires et de messageries limitent la taille des pièces jointes, sans que cette limite soit toujours affichée. Si le fichier est lourd, passez-le par <a href="compresser-pdf.html">Compresser un PDF</a>, en lisant bien le guide <a href="guide-reduire-taille-pdf-email.html">Réduire la taille d'un PDF pour l'envoyer par e-mail</a> (la compression forte transforme les pages en images).</li>
      </ul>` },
    { id: 'limites', h2: 'Ce que la fusion ne fait pas', html: `
      <ul>
        <li><strong>Elle ne protège pas le document</strong> : si vous fusionnez des pièces d'identité, ajoutez d'abord un <a href="guide-filigrane-pdf-pieces-identite.html">filigrane</a> pour limiter les réutilisations.</li>
        <li><strong>Elle ne conserve pas forcément tout ce qui est propre à un fichier</strong> (certains formulaires interactifs, par exemple) : si un formulaire doit être rempli, remplissez-le avant de l'assembler.</li>
        <li><strong>Elle ne remplace pas la consigne de l'organisme</strong> : format, taille et nombre de fichiers demandés priment.</li>
      </ul>
      <p>Pour l'opération inverse, garder seulement certaines pages d'un document déjà assemblé, voir <a href="guide-extraire-pages-pdf.html">Extraire des pages d'un PDF</a>.</p>` },
  ],
  faq: [
    ["Y a-t-il une limite au nombre de fichiers à fusionner ?", "Le site n'impose aucune limite. La seule contrainte est la mémoire de votre appareil : pour de très gros documents, un ordinateur est plus confortable qu'un téléphone."],
    ["Puis-je changer l'ordre après avoir ajouté les fichiers ?", "Oui, tant que vous n'avez pas cliqué sur « Fusionner » : glissez les fichiers dans la liste ou utilisez les flèches. Après la fusion, vous pouvez réordonner les pages avec l'outil Pivoter et réorganiser."],
    ["Peut-on mélanger des PDF et des photos ?", "Oui. Les images JPG et PNG sont ajoutées comme des pages au format A4, entre vos PDF, à l'endroit que vous indiquez."],
    ["Mes documents sont-ils envoyés sur un serveur ?", "Non. L'assemblage se fait dans votre navigateur, vos fichiers restent sur votre appareil."],
  ],
  related: ['guide-fusionner-cv-lettre-motivation-pdf.html', 'guide-photos-justificatifs-pdf-dossier-location.html', 'guide-reduire-taille-pdf-email.html'],
},
{
  file: 'guide-envoyer-justificatif-pdf-administration.html',
  cat: 'demarches',
  short: 'Envoyer un justificatif en PDF à une administration',
  title: 'Envoyer un justificatif en PDF à une administration (sans refus)',
  desc: "CAF, mutuelle, France Travail, impôts : préparez un justificatif en PDF lisible, léger et bien nommé pour qu'il soit accepté du premier coup en ligne.",
  h1: 'Envoyer un justificatif en PDF à une administration ou à un organisme',
  lead: "Pour qu'un justificatif envoyé en ligne soit accepté du premier coup, il doit être lisible, complet, dans le bon format et sous la limite de poids du site. Voici comment préparer vos pièces en PDF, étape par étape, avec les vérifications qui évitent les allers-retours.",
  tool: ['jpg-en-pdf.html', 'Transformer mes photos en PDF'],
  also: ['fusionner-pdf.html', 'compresser-pdf.html'],
  sections: [
    { id: 'pourquoi', h2: 'Pourquoi un justificatif est-il refusé ?', html: `
      <p>Les messages de refus se ressemblent d'un organisme à l'autre, et les causes sont presque toujours les mêmes :</p>
      <ul>
        <li><strong>Document illisible</strong> : photo floue, sombre, coupée sur un bord, ou prise de travers.</li>
        <li><strong>Document incomplet</strong> : seule la première page d'un avis ou d'un contrat a été envoyée, alors que la suite contient l'information utile.</li>
        <li><strong>Format ou poids non acceptés</strong> : le portail attend un PDF, ou refuse les fichiers trop volumineux.</li>
        <li><strong>Mauvaise pièce</strong> : un document qui ressemble à celui demandé mais qui n'est pas le bon (autre période, autre titulaire).</li>
        <li><strong>Pièces mélangées</strong> : plusieurs justificatifs dans un fichier alors que le site demande un fichier par pièce, ou l'inverse.</li>
      </ul>
      <p>Chaque organisme fixe ses propres règles (types de fichiers, taille maximale, nombre de pièces). Elles sont généralement indiquées sur la page de dépôt ou dans l'aide du site concerné : lisez-les avant de préparer vos fichiers, et ne vous fiez pas à ce guide pour les connaître. Il est informatif et ne remplace pas les consignes officielles.</p>` },
    { id: 'preparer', h2: 'Avant de commencer : repérez ce qui est demandé', html: `
      <p>Prenez deux minutes pour noter, sur papier ou dans un fichier texte, les points suivants tels qu'ils figurent sur le site :</p>
      <ul>
        <li>la <strong>liste exacte des pièces</strong> attendues pour votre démarche ;</li>
        <li>les <strong>formats acceptés</strong> (PDF seul, ou PDF et images) ;</li>
        <li>la <strong>taille maximale</strong> par fichier, si elle est indiquée ;</li>
        <li>si l'on demande <strong>un fichier par pièce</strong> ou un document unique ;</li>
        <li>la <strong>période</strong> concernée (par exemple les derniers mois, une année précise).</li>
      </ul>
      <p>Cette liste devient votre feuille de route : vous cocherez chaque ligne à mesure que le fichier correspondant est prêt.</p>` },
    { id: 'etapes', h2: 'Préparer un justificatif en PDF en 6 étapes', html: `
      <ol>
        <li><strong>Récupérez la pièce en bon état.</strong> Si le document existe déjà en PDF (bulletin téléchargé, attestation reçue par e-mail), utilisez ce fichier plutôt qu'une photo de son impression : il sera plus net et plus léger.</li>
        <li><strong>Si vous n'avez que du papier, photographiez-le correctement</strong> : surface plane, lumière du jour, page entière dans le cadre, texte droit. Faites une photo par page, recto et verso si nécessaire.</li>
        <li><strong>Convertissez les photos en PDF</strong> avec l'outil <a href="jpg-en-pdf.html">JPG en PDF</a> : chaque image devient une page A4, dans l'ordre que vous choisissez.</li>
        <li><strong>Assemblez les pages d'une même pièce</strong> avec <a href="fusionner-pdf.html">Fusionner des PDF</a> (par exemple le recto et le verso, ou les trois pages d'un contrat), si le site attend un seul fichier par justificatif.</li>
        <li><strong>Ôtez ce qui est en trop</strong> : page blanche, doublon, page de garde sans intérêt, avec <a href="supprimer-page-pdf.html">Supprimer une page</a>. Une page à l'envers se redresse avec <a href="organiser-pdf.html">Pivoter et réorganiser</a>.</li>
        <li><strong>Vérifiez le poids</strong> : s'il dépasse la limite, passez le fichier par <a href="compresser-pdf.html">Compresser un PDF</a> (voir plus bas).</li>
      </ol>
      <p>Tout se fait dans votre navigateur, sans application à installer : vos documents ne quittent pas votre appareil pendant ces opérations.</p>` },
    { id: 'lisibilite', h2: 'Contrôler la lisibilité', html: `
      <p>C'est la vérification la plus importante, et celle qu'on saute le plus souvent. Ouvrez le PDF final, zoomez à 100 % et relisez :</p>
      <ul>
        <li>les <strong>noms, adresses et dates</strong> : chaque caractère doit être net ;</li>
        <li>les <strong>montants et numéros</strong> : un 3 qui ressemble à un 8 suffit à faire rejeter une pièce ;</li>
        <li>les <strong>bords</strong> : aucune mention en bas ou sur les côtés ne doit être coupée ;</li>
        <li>le <strong>sens des pages</strong> : toutes se lisent sans pencher la tête.</li>
      </ul>
      <p>Si la photo d'origine est floue, refaites-la : aucune compression ni conversion ne rendra net un texte qui ne l'est pas. Le guide <a href="guide-photos-justificatifs-pdf-dossier-location.html">Transformer ses photos de justificatifs en un seul PDF</a> détaille les bons gestes de prise de vue.</p>` },
    { id: 'poids', h2: 'Respecter la limite de poids sans abîmer le document', html: `
      <p>Une photo de smartphone pèse souvent plusieurs mégaoctets, et trois ou quatre pages cumulées dépassent vite la limite d'un portail. Pour alléger :</p>
      <ul>
        <li>Essayez d'abord un <strong>niveau de compression doux</strong> et regardez le résultat : le texte doit rester parfaitement lisible.</li>
        <li>N'utilisez la compression forte qu'en dernier recours. Elle transforme les pages en images, ce qui allège beaucoup mais rend le texte non sélectionnable. Le guide <a href="guide-reduire-taille-pdf-email.html">Réduire la taille d'un PDF pour l'envoyer par e-mail</a> explique les différences.</li>
        <li>Si le fichier reste trop gros parce qu'il regroupe beaucoup de pièces, <strong>scindez-le</strong> : <a href="diviser-pdf.html">Diviser un PDF</a> permet d'en tirer plusieurs fichiers plus petits, un par pièce.</li>
      </ul>` },
    { id: 'nommer', h2: 'Nommer et ranger ses fichiers', html: `
      <p>Un nom clair vous évite de vous tromper au moment du dépôt, et facilite la vie du gestionnaire qui traitera votre dossier. Une convention simple fonctionne bien : <code>Nom-Prenom-type-de-piece-annee.pdf</code>, par exemple <code>Dupont-Marie-avis-imposition-2025.pdf</code>. Évitez les accents et les espaces si le site les gère mal, et bannissez les noms du genre <code>scan(2)-final-v3.pdf</code>.</p>
      <p>Gardez ensuite tous les fichiers envoyés dans un même dossier, avec la date d'envoi. Si une question survient quelques mois plus tard, vous saurez exactement ce qui a été transmis.</p>` },
    { id: 'confidentialite', h2: 'Protéger vos données personnelles', html: `
      <ul>
        <li><strong>N'envoyez que ce qui est demandé.</strong> Si un document contient des informations sans rapport avec votre démarche, demandez-vous s'il est vraiment nécessaire ou s'il existe une version plus restreinte (attestation, extrait).</li>
        <li><strong>Passez par le canal officiel</strong> indiqué sur votre espace personnel plutôt que par un message dont vous n'êtes pas sûr de l'expéditeur. Un e-mail qui vous demande vos pièces d'identité en urgence peut être une tentative d'escroquerie : vérifiez en vous connectant vous-même au site de l'organisme.</li>
        <li><strong>Pour une copie de pièce d'identité envoyée à un tiers</strong> (et non à une administration qui l'exige), ajoutez un filigrane précisant l'usage : voir <a href="guide-filigrane-pdf-pieces-identite.html">Ajouter un filigrane sur un PDF</a>.</li>
      </ul>` },
    { id: 'apres', h2: 'Après l\'envoi', html: `
      <p>Vérifiez que le dépôt a bien été pris en compte : accusé de réception à l'écran, e-mail de confirmation, ou statut mis à jour dans votre espace. Faites une capture ou enregistrez la confirmation. Si la pièce est signalée comme non conforme, lisez le motif, corrigez le fichier concerné (souvent la lisibilité ou le poids) et redéposez-le, sans reprendre tout le dossier.</p>
      <p>Lorsqu'un formulaire à compléter ou à signer est demandé en plus des justificatifs, remplissez-le d'abord avec <a href="remplir-formulaire-pdf.html">Remplir un formulaire</a> ou <a href="signer-pdf.html">Signer un PDF</a> : le guide <a href="guide-remplir-formulaire-administratif-pdf.html">Remplir un formulaire administratif en PDF</a> vous accompagne pas à pas.</p>` },
  ],
  faq: [
    ["Une photo de mon document suffit-elle, ou faut-il un PDF ?", "Cela dépend du site : certains acceptent les images, d'autres exigent un PDF. Vérifiez la page de dépôt. Si un PDF est demandé, convertissez vos photos avec l'outil JPG en PDF."],
    ["Faut-il un seul fichier ou un fichier par pièce ?", "Suivez la consigne du site. Si elle n'est pas précise, un fichier par pièce, bien nommé, est en général plus simple à traiter, mais ce choix dépend de l'organisme."],
    ["Mon fichier est trop lourd : que faire ?", "Compressez-le avec un niveau doux, vérifiez que le texte reste lisible, puis envisagez de le diviser en plusieurs fichiers si la limite est toujours dépassée."],
    ["Mes pièces sont-elles envoyées sur le site pdfgratuit.com ?", "Non. Les outils travaillent dans votre navigateur : vos fichiers restent sur votre appareil jusqu'à ce que vous les déposiez vous-même chez l'organisme."],
  ],
  related: ['guide-photos-justificatifs-pdf-dossier-location.html', 'guide-reduire-taille-pdf-email.html', 'guide-remplir-formulaire-administratif-pdf.html'],
},
{
  file: 'guide-attestation-sur-honneur-pdf.html',
  cat: 'demarches',
  short: "Attestation sur l'honneur : la signer et l'envoyer en PDF",
  title: "Attestation sur l'honneur en PDF : la signer et l'envoyer",
  desc: "Une attestation sur l'honneur à signer sans imprimante ? Complétez-la, datez-la, signez-la en PDF et envoyez-la : étapes, erreurs à éviter, contrôles finaux.",
  h1: "Attestation sur l'honneur : la compléter, la signer et l'envoyer en PDF",
  lead: "Pour une attestation sur l'honneur, il faut un texte clair, une date, votre nom et une signature, puis un fichier PDF lisible que l'organisme accepte. Voici comment compléter et signer le document à l'écran, sans imprimer ni scanner, et ce qu'il faut contrôler avant de l'envoyer.",
  tool: ['signer-pdf.html', 'Signer mon attestation'],
  also: ['remplir-formulaire-pdf.html'],
  sections: [
    { id: 'quoi', h2: "À quoi sert une attestation sur l'honneur ?", html: `
      <p>C'est une déclaration écrite, datée et signée, par laquelle vous affirmez qu'un fait est exact : par exemple que vous hébergez quelqu'un, que vous n'avez pas changé de situation, ou qu'un document est perdu. Les organismes la demandent quand aucune autre preuve n'existe ou en complément d'un dossier.</p>
      <p>Comme vous y engagez votre parole, ne déclarez que ce qui est vrai et vérifiable. Les conséquences d'une fausse déclaration dépendent du cas : en cas de doute, renseignez-vous sur le site officiel de l'organisme ou auprès d'un service d'information juridique. Ce guide est informatif et ne remplace pas un conseil juridique.</p>` },
    { id: 'modele', h2: 'Partir du bon document', html: `
      <p>Selon la démarche, vous êtes dans l'un de ces deux cas :</p>
      <ul>
        <li><strong>L'organisme fournit un modèle</strong> (en PDF, sur son site ou dans votre espace en ligne). Utilisez-le tel quel : certains refusent les textes libres quand un modèle existe. Téléchargez-le depuis le site officiel, jamais depuis un site tiers qui le fait payer.</li>
        <li><strong>Aucun modèle n'est imposé.</strong> Rédigez alors votre texte dans un traitement de texte, puis enregistrez-le ou exportez-le en PDF. Notre site ne crée pas de document à partir de rien : il sert à compléter, signer et préparer un PDF qui existe déjà.</li>
      </ul>
      <p>Une attestation libre comprend généralement : vos nom, prénom, date et lieu de naissance, votre adresse, la phrase précise que vous attestez, la mention du but (« pour servir et valoir ce que de droit », ou le nom de la démarche), la date, le lieu et la signature. Adaptez-la aux consignes reçues.</p>` },
    { id: 'etapes', h2: "Compléter et signer l'attestation en 6 étapes", html: `
      <ol>
        <li><strong>Lisez le modèle en entier</strong> avant d'écrire : repérez les cases, les phrases à recopier et l'endroit prévu pour la signature.</li>
        <li>Ouvrez l'outil <a href="remplir-formulaire-pdf.html">Remplir un formulaire</a> et choisissez votre PDF. Il reste sur votre appareil et n'est pas envoyé sur un serveur.</li>
        <li><strong>Ajoutez votre texte</strong> avec l'outil Texte : cliquez dans chaque emplacement, tapez, puis réglez la taille pour que tout tienne sans dépasser. Pour une case à cocher, tapez un « X » dans la case.</li>
        <li><strong>Ajoutez la date</strong> avec l'outil « Date », près de la signature, et le lieu si le modèle le prévoit.</li>
        <li><strong>Signez</strong> avec l'outil <a href="signer-pdf.html">Signer un PDF</a> : dessinez votre signature, tapez-la ou importez-en une image, puis glissez-la à l'endroit prévu, juste sous le texte. Sur un smartphone, la démarche est identique (voir <a href="signer-pdf-telephone.html">signer sur téléphone</a>).</li>
        <li>Téléchargez le PDF, puis <strong>rouvrez-le</strong> pour vérifier que tout y figure : le fichier téléchargé est une nouvelle copie, votre original n'est pas modifié.</li>
      </ol>
      <p>Pensez à télécharger avant de fermer la page : le travail n'est conservé nulle part ailleurs.</p>` },
    { id: 'signature', h2: 'Où et comment placer la signature', html: `
      <ul>
        <li>Placez-la <strong>sous la mention finale</strong>, sans recouvrir de texte : une signature qui masque une phrase peut faire refuser la pièce.</li>
        <li>Si l'attestation fait plusieurs pages, ajoutez vos initiales ou votre signature sur chacune quand l'organisme le demande.</li>
        <li>Une signature insérée sur un PDF est une <strong>signature électronique simple</strong>. Elle suffit à de nombreux usages courants, mais certains organismes exigent une signature manuscrite scannée, ou un service en ligne dédié. Vérifiez la consigne avant d'envoyer.</li>
        <li>Si une signature manuscrite est demandée, une photo de votre signature sur papier, importée dans l'outil, peut convenir : voir <a href="guide-signer-pdf-sans-imprimer.html">Signer un PDF sans l'imprimer</a>.</li>
      </ul>` },
    { id: 'joindre', h2: "Joindre une pièce d'identité ou des justificatifs", html: `
      <p>Beaucoup d'attestations doivent être accompagnées d'une copie de pièce d'identité ou d'un justificatif. Dans ce cas :</p>
      <ul>
        <li>Photographiez ou scannez la pièce à plat, en pleine lumière, puis transformez-la en PDF avec <a href="jpg-en-pdf.html">JPG en PDF</a>.</li>
        <li>Ajoutez un filigrane indiquant l'usage et la date, comme l'explique le guide <a href="guide-filigrane-pdf-pieces-identite.html">Ajouter un filigrane sur une pièce d'identité</a> : cela limite les réutilisations. Si l'organisme exige une copie sans ajout, suivez sa consigne.</li>
        <li>Assemblez l'attestation et ses pièces dans l'ordre demandé avec <a href="fusionner-pdf.html">Fusionner des PDF</a>, ou gardez des fichiers séparés si le site attend un fichier par pièce.</li>
      </ul>` },
    { id: 'verifier', h2: 'Vérifications avant envoi', html: `
      <ul>
        <li><strong>Identité</strong> : nom, prénom, date de naissance et adresse identiques à ceux de vos autres pièces.</li>
        <li><strong>Phrase d'attestation</strong> : exacte, sans rature ni texte coupé ; zoomez à 100 % pour relire.</li>
        <li><strong>Date et signature</strong> présentes, lisibles, au bon endroit.</li>
        <li><strong>Nom du fichier</strong> clair, par exemple <code>Nom-Prenom-attestation-sur-honneur.pdf</code>.</li>
        <li><strong>Poids</strong> : si un portail refuse un fichier trop lourd, consultez <a href="guide-reduire-taille-pdf-email.html">Réduire la taille d'un PDF</a>, en gardant à l'esprit que la compression forte transforme les pages en images.</li>
        <li><strong>Mode d'envoi</strong> : dépôt en ligne, e-mail ou courrier, selon ce que précise l'organisme. Conservez une copie du fichier et la preuve de l'envoi.</li>
      </ul>
      <p>Pour l'ensemble des règles de préparation d'une pièce, voir aussi <a href="guide-envoyer-justificatif-pdf-administration.html">Envoyer un justificatif en PDF à une administration</a>.</p>` },
    { id: 'erreurs', h2: 'Les erreurs qui font refuser une attestation', html: `
      <ul>
        <li>Utiliser un <strong>ancien modèle</strong> alors qu'une version plus récente existe.</li>
        <li>Oublier la <strong>date</strong> ou la <strong>signature</strong>, ou les placer à côté du bloc prévu.</li>
        <li>Envoyer une <strong>photo penchée ou coupée</strong> plutôt qu'un PDF net.</li>
        <li>Mélanger l'attestation et des pièces <strong>sans l'ordre demandé</strong>.</li>
        <li>Joindre une attestation <strong>non signée par la bonne personne</strong> : si un tiers atteste pour vous (hébergeur, employeur), c'est lui qui doit compléter et signer le document.</li>
      </ul>
      <p>Dans ce dernier cas, vous pouvez lui envoyer le PDF vierge : il le complète et le signe de son côté, avec les mêmes outils, puis vous le renvoie.</p>` },
  ],
  faq: [
    ["Peut-on signer une attestation sur l'honneur au format PDF ?", "Oui, techniquement : la signature s'ajoute sur le PDF. Mais l'accepter ou non relève de l'organisme destinataire, qui peut exiger une signature manuscrite ou un service en ligne. Consultez sa procédure officielle."],
    ["Faut-il imprimer l'attestation pour la signer ?", "Pas forcément. Vous pouvez la compléter et la signer à l'écran, puis la télécharger. Si l'organisme exige un original papier, il faudra l'imprimer."],
    ["Mon attestation est-elle envoyée sur un serveur ?", "Non. Le document est traité dans votre navigateur et n'est pas transmis au site. Pensez à le télécharger avant de fermer la page."],
    ["Puis-je rédiger l'attestation directement sur le site ?", "Non. Le site complète et signe un PDF existant. Pour un texte libre, rédigez-le dans un traitement de texte, enregistrez-le en PDF, puis signez-le ici."],
  ],
  related: ['guide-remplir-formulaire-administratif-pdf.html', 'guide-signer-pdf-sans-imprimer.html', 'guide-envoyer-justificatif-pdf-administration.html'],
},
{
  file: 'guide-modifier-texte-pdf.html',
  cat: 'pages',
  short: "Modifier le texte d'un PDF gratuitement",
  title: "Comment modifier le texte d'un PDF gratuitement (sans logiciel)",
  desc: "Corriger une faute, changer une date ou un montant dans un PDF : modifier le texte directement, ajouter une mention, masquer un passage. Méthode pas à pas et limites.",
  h1: "Comment modifier le texte d'un PDF gratuitement",
  lead: "Pour corriger un mot, une date ou un montant dans un PDF, ouvrez-le dans l'éditeur en ligne, cliquez sur le texte à changer, tapez la correction, puis téléchargez le nouveau fichier. Cela fonctionne bien sur les PDF créés par ordinateur ; les documents scannés demandent une autre méthode. Voici les étapes et les pièges à connaître.",
  tool: ['modifier-pdf.html', 'Modifier mon PDF'],
  also: ['signer-pdf.html'],
  sections: [
    { id: 'type', h2: 'D\'abord : de quel type de PDF s\'agit-il ?', html: `
      <p>Un PDF peut contenir deux choses très différentes, et la méthode dépend de la vôtre :</p>
      <ul>
        <li><strong>Un PDF « texte »</strong> : exporté depuis Word, un logiciel de facturation, un site web… Le texte est réellement présent dans le fichier. Vous pouvez le sélectionner à la souris et le copier. C'est le cas favorable : on peut cliquer sur une phrase et la réécrire.</li>
        <li><strong>Un PDF « image »</strong> : un scan, ou une photo transformée en PDF. Chaque page est une photo ; il n'y a aucun texte à modifier. Pour corriger quelque chose, il faut recouvrir la zone puis écrire par-dessus (voir plus bas).</li>
      </ul>
      <p>Test rapide : essayez de sélectionner un mot avec la souris. S'il se surligne, vous avez un PDF texte. Sinon, c'est une image.</p>` },
    { id: 'etapes', h2: 'Modifier un texte existant en 5 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="modifier-pdf.html">Modifier un PDF</a> et déposez votre fichier. Il est traité dans votre navigateur et n'est pas envoyé sur un serveur.</li>
        <li>Choisissez « Modifier le texte », puis passez la souris sur la page : les zones modifiables s'affichent au survol.</li>
        <li>Cliquez sur la ligne à corriger et tapez votre correction. Gardez des textes de longueur voisine : un mot beaucoup plus long risque de déborder sur son voisin.</li>
        <li>Relisez la page à 100 % de zoom, en vérifiant que rien ne chevauche le reste.</li>
        <li>Cliquez sur « Télécharger le PDF modifié ». Le fichier obtenu est une copie : votre original n'est pas touché, ce qui permet de recommencer.</li>
      </ol>
      <p>Si une erreur s'est glissée, le bouton « Annuler » permet de revenir en arrière avant de télécharger. Une fois la page fermée, rien n'est conservé : téléchargez avant de partir.</p>` },
    { id: 'ajouter', h2: 'Ajouter du texte là où il n\'y a rien', html: `
      <p>Parfois, il ne s'agit pas de corriger mais de compléter : une mention, un numéro de dossier, une précision en marge. Utilisez l'outil « Texte », cliquez à l'endroit voulu et tapez. Vous pouvez régler la police (sans-serif, serif ou machine), la taille, le gras, l'italique et la couleur, puis déplacer ou redimensionner la zone en la sélectionnant.</p>
      <p>L'outil « Date » insère la date du jour d'un clic, pratique près d'une signature. Pour les formulaires à cases, le guide <a href="guide-remplir-formulaire-administratif-pdf.html">remplir un formulaire administratif en PDF</a> détaille la démarche.</p>` },
    { id: 'scan', h2: 'Corriger un PDF scanné ou une zone impossible à éditer', html: `
      <p>Quand le texte ne se sélectionne pas, ou quand il ne reste pas dans le même style après modification, passez par la méthode du recouvrement :</p>
      <ol>
        <li>Choisissez l'outil « Effacer » et tracez un rectangle blanc sur le passage à remplacer.</li>
        <li>Avec l'outil « Texte », écrivez la nouvelle version par-dessus, en ajustant la taille pour qu'elle ressemble à l'original.</li>
        <li>Vérifiez que le rectangle ne laisse pas dépasser un bout de l'ancien texte, surtout sur un fond coloré (un rectangle blanc se voit sur un fond gris).</li>
      </ol>
      <p>Cette technique ne supprime pas toujours la donnée cachée sous le rectangle de manière irréversible dans la structure du fichier. Si vous voulez rendre une information confidentielle, ne comptez pas sur un simple masquage : une fois le fichier prêt, vérifiez-le, et pour un document sensible, privilégiez l'envoi d'une version où l'information n'existe plus (par exemple en refaisant le document à partir de sa source).</p>` },
    { id: 'honnete', h2: 'Ce que vous pouvez (et ne devriez pas) changer', html: `
      <p>Modifier un PDF est légitime pour corriger vos propres documents : une faute dans votre CV, une adresse dans votre lettre, un devis que vous avez rédigé. Mais retouchez avec prudence :</p>
      <ul>
        <li><strong>Ne modifiez jamais un document émis par un tiers</strong> (bulletin de salaire, avis d'imposition, relevé bancaire, facture d'un fournisseur) pour en changer les chiffres. Présenter un document altéré à une administration, un propriétaire ou une banque peut avoir de graves conséquences. Si une information est fausse, demandez une version corrigée à l'émetteur.</li>
        <li>Si vous devez cacher un élément personnel (numéro, adresse) pour un usage précis, mieux vaut le signaler franchement qu'effacer sans trace : le <a href="guide-filigrane-pdf-pieces-identite.html">filigrane</a> est une manière claire de limiter les réutilisations d'une pièce d'identité.</li>
        <li>Certains PDF portent une signature électronique certifiée : toute modification invalide cette signature. Si vous devez changer le contenu, demandez plutôt un nouveau document à l'émetteur.</li>
      </ul>
      <p>Ces remarques sont informatives et ne remplacent pas un conseil juridique.</p>` },
    { id: 'rendu', h2: 'Soigner le rendu final', html: `
      <ul>
        <li><strong>Police</strong> : si le texte modifié change d'aspect, essayez les trois familles proposées et ajustez la taille, jusqu'à ce que la ligne se fonde dans le reste.</li>
        <li><strong>Alignement</strong> : pour un montant ou une colonne, alignez à droite et à gauche en vous aidant d'un zoom élevé, puis dézoomez pour juger l'ensemble.</li>
        <li><strong>Pages inutiles</strong> : après vos corrections, supprimez ce qui ne sert plus avec <a href="supprimer-page-pdf.html">Supprimer une page</a>.</li>
        <li><strong>Poids du fichier</strong> : si le résultat est trop lourd pour un envoi, voyez <a href="guide-reduire-taille-pdf-email.html">Réduire la taille d'un PDF</a>.</li>
        <li><strong>Nom du fichier</strong> : ajoutez « -corrige » ou la date, pour ne pas confondre avec l'original.</li>
      </ul>` },
    { id: 'apres', h2: 'Et après la correction ?', html: `
      <p>Votre PDF est corrigé : il reste à le signer si nécessaire avec <a href="signer-pdf.html">Signer un PDF</a>, ou à l'assembler avec d'autres pièces via <a href="fusionner-pdf.html">Fusionner des PDF</a>. Conservez l'original et la version modifiée, au cas où l'on vous demanderait de justifier la correction.</p>` },
  ],
  faq: [
    ["Peut-on vraiment modifier le texte d'un PDF gratuitement ?", "Oui, quand le PDF contient du vrai texte : l'éditeur du site permet de cliquer sur un passage et de le réécrire, sans inscription. Pour un scan, il faut recouvrir la zone puis écrire par-dessus."],
    ["Pourquoi la police change-t-elle après ma correction ?", "Le fichier d'origine peut utiliser une police que le navigateur ne retrouve pas à l'identique. Essayez les trois familles proposées (sans-serif, serif, machine) et réglez la taille pour approcher le rendu initial."],
    ["Mon PDF est protégé par un mot de passe : que faire ?", "Retirez d'abord la protection avec le mot de passe depuis votre lecteur PDF (Imprimer en PDF), puis rouvrez le fichier dans l'outil."],
    ["Mes documents sont-ils envoyés sur vos serveurs ?", "Non. Le traitement se fait dans votre navigateur et le fichier reste sur votre appareil. Téléchargez le résultat avant de fermer la page."],
  ],
  related: ['guide-remplir-formulaire-administratif-pdf.html', 'guide-supprimer-page-pdf.html', 'guide-signer-pdf-sans-imprimer.html'],
},
{
  file: 'guide-changer-ordre-pages-pdf.html',
  cat: 'pages',
  short: "Changer l'ordre des pages d'un PDF",
  title: "Comment changer l'ordre des pages d'un PDF (gratuit, en ligne)",
  desc: "Remettre les pages d'un PDF dans le bon ordre : glisser les miniatures, utiliser les flèches, inverser un scan à l'envers, puis enregistrer le nouveau fichier.",
  h1: "Changer l'ordre des pages d'un PDF",
  lead: "Une page est au mauvais endroit, ou votre scan s'est enregistré à l'envers ? Ouvrez le PDF dans l'outil de réorganisation : chaque page apparaît en miniature, vous la faites glisser à sa nouvelle place, puis vous téléchargez le fichier remis en ordre. Voici la marche à suivre, avec les cas qui posent problème.",
  tool: ['organiser-pdf.html', 'Réorganiser mes pages'],
  also: ['diviser-pdf.html'],
  sections: [
    { id: 'quand', h2: 'Quand a-t-on besoin de réordonner un PDF ?', html: `
      <p>Les pages d'un PDF se retrouvent rarement dans le bon ordre par hasard. Voici les situations les plus courantes :</p>
      <ul>
        <li><strong>Un scan fait page par page</strong> : vous avez numérisé un dossier et la page 4 est passée avant la page 2.</li>
        <li><strong>Un recto-verso scanné en deux fois</strong> : le scanner à alimentation simple donne d'abord tous les rectos, puis tous les versos, parfois dans l'ordre inverse.</li>
        <li><strong>Un document assemblé à la hâte</strong> : après avoir <a href="fusionner-pdf.html">fusionné plusieurs PDF</a>, une pièce se trouve au mauvais endroit (la lettre de motivation après le CV, par exemple).</li>
        <li><strong>Un dossier qui demande un ordre précis</strong> : certaines démarches listent les pièces dans un ordre donné. Lisez les consignes de l'organisme et suivez-les.</li>
      </ul>` },
    { id: 'etapes', h2: 'Réorganiser les pages en 5 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="organiser-pdf.html">Pivoter et réorganiser</a> et déposez votre PDF. Il est traité dans votre navigateur et n'est pas envoyé sur un serveur.</li>
        <li>Repérez, sur la grille de miniatures, la page à déplacer. Zoomez avec votre navigateur si le texte est trop petit pour être lu.</li>
        <li>Faites glisser la miniature jusqu'à sa nouvelle position. Sur téléphone ou tablette, où le glisser-déposer est moins précis, utilisez les flèches ◀ ▶ sous chaque page pour la décaler d'un cran.</li>
        <li>Recommencez pour les autres pages, puis parcourez la grille de gauche à droite pour vérifier la séquence complète.</li>
        <li>Cliquez sur « Télécharger le PDF ». Vous obtenez un nouveau fichier ; l'original reste intact sur votre appareil.</li>
      </ol>
      <p>Astuce : si vous devez déplacer beaucoup de pages, commencez par la première position et avancez dans l'ordre. Cela évite de défaire un classement déjà fait.</p>` },
    { id: 'inverser', h2: 'Inverser tout le document d\'un coup', html: `
      <p>Quand un document entier est dans l'ordre inverse, par exemple un paquet de feuilles scanné en commençant par la dernière, inutile de tout déplacer à la main. Le bouton « Inverser l'ordre » retourne l'ensemble : la dernière page devient la première.</p>
      <p>Attention au cas du recto-verso scanné en deux passages. Si vous avez des rectos (1, 3, 5) puis des versos (6, 4, 2), l'inversion seule ne suffit pas, car il faut aussi intercaler les deux séries. Dans ce cas, deux approches fonctionnent :</p>
      <ul>
        <li>déplacer les pages une à une jusqu'à obtenir 1, 2, 3, 4, 5, 6 ;</li>
        <li>ou, plus rapide sur un long document, extraire les pages dans l'ordre voulu avec l'outil <a href="diviser-pdf.html">Diviser un PDF</a>, en saisissant par exemple « 1, 6, 2, 5, 3, 4 » : les pages sont reprises dans l'ordre que vous écrivez.</li>
      </ul>
      <p>Faites un essai sur un document de quelques pages avant de traiter un gros dossier, pour être sûr de la logique de votre scanner. Notez sur un papier l'ordre voulu avant de commencer (par exemple « 1, 2, 3, 4, 5, 6 ») et cochez au fur et à mesure : sur vingt pages, on s'y perd vite sans repère, et un contrôle final page par page évite les mauvaises surprises une fois le fichier envoyé.</p>` },
    { id: 'orientation', h2: 'Profiter de l\'écran pour corriger aussi le reste', html: `
      <p>Comme vous avez toutes les pages sous les yeux, c'est le bon moment pour traiter les autres défauts :</p>
      <ul>
        <li><strong>Une page couchée ou à l'envers</strong> : cliquez sur les boutons de rotation sous la miniature (voir le guide <a href="guide-pivoter-page-pdf.html">faire pivoter une page d'un PDF</a>).</li>
        <li><strong>Une page blanche ou en double</strong> : supprimez-la d'un clic ; elle est grisée et n'apparaîtra pas dans le fichier final. Vous pouvez la restaurer avant de télécharger. Pour le détail, voyez <a href="guide-supprimer-page-pdf.html">supprimer une page d'un PDF</a>.</li>
        <li><strong>Une page à garder à part</strong> : notez son numéro et utilisez l'extraction pour la sortir dans un fichier séparé.</li>
      </ul>
      <p>Le contenu des pages n'est pas modifié : texte et images restent identiques, seule leur position ou leur orientation change.</p>` },
    { id: 'verifier', h2: 'Vérifier avant d\'envoyer', html: `
      <p>Un dossier mal ordonné fait mauvaise impression, et un ordre qui ne respecte pas une consigne peut ralentir le traitement. Avant de l'envoyer :</p>
      <ul>
        <li><strong>Rouvrez le fichier téléchargé</strong> dans votre lecteur PDF et faites défiler toutes les pages, sans vous fier uniquement aux miniatures.</li>
        <li><strong>Numérotez les pages</strong> si le document est long : avec <a href="numeroter-pages-pdf.html">Numéroter les pages</a>, l'ordre devient évident pour le lecteur, et une page manquante se repère tout de suite.</li>
        <li><strong>Contrôlez la cohérence</strong> : une pièce qui se termine à la page suivante, un tableau coupé, une signature en dernière page doivent apparaître au bon endroit.</li>
        <li><strong>Donnez un nom clair au fichier</strong> (« dossier-complet-ordonne.pdf » plutôt que « scan0003.pdf »).</li>
        <li><strong>Gardez l'original</strong> au cas où vous devriez refaire l'opération.</li>
      </ul>` },
    { id: 'limites', h2: 'Limites à connaître', html: `
      <ul>
        <li><strong>PDF protégé par mot de passe</strong> : retirez la protection depuis votre lecteur PDF avant de l'ouvrir dans l'outil.</li>
        <li><strong>PDF signé électroniquement</strong> : réordonner les pages crée un nouveau fichier, qui ne porte plus la signature certifiée d'origine. Si le document a été signé par un tiers, demandez-lui plutôt la bonne version.</li>
        <li><strong>Très gros fichiers</strong> : sur un document de plusieurs centaines de pages, la grille peut mettre du temps à s'afficher selon votre appareil. Divisez d'abord le PDF en parties plus petites si besoin.</li>
        <li><strong>Liens et signets internes</strong> : après un déplacement de pages, les liens internes d'un sommaire peuvent ne plus pointer au bon endroit. Vérifiez-les si votre document en contient.</li>
      </ul>` },
  ],
  faq: [
    ["Comment déplacer une seule page dans un PDF ?", "Ouvrez le PDF dans l'outil de réorganisation, faites glisser la miniature de la page vers sa nouvelle position (ou utilisez les flèches ◀ ▶), puis téléchargez le fichier."],
    ["Puis-je réorganiser un PDF sur mon téléphone ?", "Oui. Le glisser-déposer au doigt peut être imprécis : servez-vous plutôt des flèches sous chaque page pour la décaler pas à pas."],
    ["L'ordre d'origine est-il conservé quelque part ?", "Votre fichier de départ n'est pas modifié : vous téléchargez une copie réordonnée. Gardez l'original pour pouvoir recommencer."],
    ["Mes documents sont-ils envoyés sur vos serveurs ?", "Non. Le traitement se fait dans votre navigateur et le fichier reste sur votre appareil. Téléchargez le résultat avant de fermer la page."],
  ],
  related: ['guide-pivoter-page-pdf.html', 'guide-fusionner-plusieurs-pdf.html', 'guide-numeroter-pages-pdf.html'],
},
{
  file: 'guide-convertir-photo-jpg-en-pdf.html',
  cat: 'convertir',
  short: 'Convertir une photo (JPG) en PDF',
  title: 'Comment convertir une photo JPG en PDF (gratuit, sur téléphone)',
  desc: "Transformer une ou plusieurs photos JPG ou PNG en un seul PDF depuis votre téléphone : étapes, ordre des pages, formats acceptés (pas HEIC) et poids du fichier.",
  h1: 'Convertir une photo JPG en PDF',
  lead: "Vous avez pris un document en photo et on vous demande un PDF ? Ouvrez l'outil JPG en PDF, ajoutez vos photos, mettez-les dans l'ordre et téléchargez le fichier : chaque image devient une page. Voici la marche à suivre, avec les pièges à éviter (format de photo, poids, lisibilité).",
  tool: ['jpg-en-pdf.html', 'Convertir mes photos en PDF'],
  also: ['fusionner-pdf.html'],
  sections: [
    { id: 'pourquoi', h2: 'Pourquoi passer d\'une photo à un PDF ?', html: `
      <p>Un site de démarches, un employeur ou une agence demande souvent un PDF plutôt qu'une image. Les raisons sont pratiques :</p>
      <ul>
        <li><strong>Un seul fichier</strong> au lieu de six photos qui arrivent dans le désordre.</li>
        <li><strong>Un format lisible partout</strong> : un PDF s'ouvre de la même façon sur un ordinateur, un téléphone ou une imprimante.</li>
        <li><strong>Une mise en page propre</strong> : chaque image est placée sur une page A4, ce qui évite les documents découpés ou trop grands à l'impression.</li>
        <li><strong>Un champ de dépôt qui n'accepte que le PDF</strong> : c'est fréquent sur les formulaires en ligne.</li>
      </ul>
      <p>Si vous préparez un dossier précis, comme une location, le guide <a href="guide-photos-justificatifs-pdf-dossier-location.html">regrouper ses justificatifs en un seul PDF</a> détaille les pièces habituelles. Ici, on s'intéresse à la conversion elle-même, quel que soit le document.</p>` },
    { id: 'photographier', h2: 'Bien prendre la photo avant de convertir', html: `
      <p>La conversion ne rattrape pas une mauvaise image : le PDF contiendra exactement ce que montre la photo. Quelques gestes simples font la différence :</p>
      <ul>
        <li>Posez le document à plat, sur une surface unie, dans une pièce bien éclairée. Évitez le flash, qui crée un reflet blanc sur le papier brillant.</li>
        <li>Tenez le téléphone parallèlement à la feuille, au-dessus, pour que les lignes restent droites.</li>
        <li>Cadrez toute la page, sans couper les bords ni laisser un doigt dans le champ.</li>
        <li>Zoomez sur la photo dans votre galerie : si vous ne pouvez pas lire un chiffre ou un nom, la personne qui recevra le PDF ne le pourra pas non plus. Refaites la photo.</li>
        <li>Prenez la photo <strong>dans le bon sens</strong> : l'outil ne fait pas pivoter les images, une photo couchée restera couchée dans le PDF.</li>
      </ul>` },
    { id: 'etapes', h2: 'Convertir en 5 étapes', html: `
      <ol>
        <li>Ouvrez l'outil <a href="jpg-en-pdf.html">JPG en PDF</a> dans le navigateur de votre téléphone (Safari, Chrome…) ou de votre ordinateur.</li>
        <li>Appuyez sur « Choisir des images » et sélectionnez vos photos dans la galerie ou dans le dossier Téléchargements. Vous pouvez en ajouter plusieurs d'un coup, puis d'autres ensuite.</li>
        <li>Vérifiez l'ordre de la liste et déplacez les images par glisser-déposer si besoin : l'ordre de la liste sera l'ordre des pages.</li>
        <li>Cliquez sur « Créer le PDF ». Chaque image est placée sur une page A4, en portrait ou en paysage selon sa forme, sans être déformée ni rognée, avec une petite marge.</li>
        <li>Téléchargez le fichier, puis ouvrez-le pour parcourir toutes les pages avant de l'envoyer.</li>
      </ol>
      <p>Le traitement a lieu dans votre navigateur : vos photos ne sont pas envoyées sur un serveur, ce qui compte quand elles montrent une pièce d'identité ou un document bancaire.</p>` },
    { id: 'formats', h2: 'Quels formats de photo sont acceptés ?', html: `
      <p>L'outil accepte les images <strong>JPG (JPEG) et PNG</strong>. C'est le cas de la plupart des photos et des captures d'écran. Deux points demandent de l'attention :</p>
      <ul>
        <li><strong>Les photos HEIC des iPhone</strong> : selon les réglages, un iPhone enregistre en HEIC, un format que l'outil ne lit pas. Dans Réglages &gt; Appareil photo &gt; Formats, choisir « Le plus compatible » fait enregistrer les prochaines photos en JPG. Pour une photo déjà prise, l'exporter ou la partager depuis l'app Photos produit souvent un JPG ; vérifiez l'extension du fichier obtenu.</li>
        <li><strong>Les autres formats (WebP par exemple)</strong> : ils ne sont pas pris en charge. Ouvrez l'image, faites-en une capture d'écran ou réenregistrez-la en JPG ou PNG.</li>
      </ul>
      <p>Si votre document existe déjà en PDF, vous pouvez le déposer dans la même liste que vos images : l'outil mélange photos et PDF et les assemble dans l'ordre choisi.</p>` },
    { id: 'poids', h2: 'Garder un fichier assez léger', html: `
      <p>Les photos récentes sont très détaillées, donc lourdes. Un PDF de quelques photos peut vite dépasser la limite d'une messagerie ou d'un formulaire en ligne. Si le fichier est trop gros, utilisez <a href="compresser-pdf.html">Compresser un PDF</a>, puis rouvrez le résultat pour vérifier que le texte reste lisible. Le guide <a href="guide-reduire-taille-pdf-email.html">réduire la taille d'un PDF pour l'envoyer par e-mail</a> explique comment choisir le niveau de compression.</p>
      <p>Autre option avant conversion : si vous avez pris dix photos du même document, ne gardez que la meilleure de chaque page.</p>` },
    { id: 'apres', h2: 'Et après la conversion ?', html: `
      <ul>
        <li><strong>Une page en trop ou en double</strong> : retirez-la avec <a href="supprimer-page-pdf.html">Supprimer une page</a> plutôt que de tout refaire.</li>
        <li><strong>Pages à renuméroter ou à signaler</strong> : <a href="numeroter-pages-pdf.html">Numéroter les pages</a> aide le destinataire à s'y retrouver dans un dossier long.</li>
        <li><strong>Une signature ou une date à ajouter</strong> : <a href="signer-pdf.html">Signer un PDF</a> permet de poser la signature sur la page voulue.</li>
        <li><strong>Une copie de pièce d'identité à protéger</strong> : une mention en filigrane précisant l'usage du document limite les réutilisations. Voir le guide sur le <a href="guide-filigrane-pdf-pieces-identite.html">filigrane pour les pièces d'identité</a>.</li>
        <li><strong>Un nom de fichier clair</strong> : « justificatif-domicile-2026.pdf » vaut mieux que « IMG_4821.pdf ».</li>
      </ul>` },
    { id: 'limites', h2: 'Ce que l\'outil ne fait pas', html: `
      <p>Pour rester honnête sur ses limites : la conversion place les images telles quelles dans le PDF. Elle ne redresse pas une photo prise de travers, n'améliore pas la luminosité et ne reconnaît pas le texte : le PDF obtenu est composé d'images, on ne peut donc pas y sélectionner ou copier les mots. Si un destinataire exige un document « avec texte reconnaissable », il faudra passer par un autre logiciel. Quant à savoir si une administration ou un propriétaire accepte telle ou telle copie, c'est à lui de le préciser : consultez ses consignes.</p>` },
  ],
  faq: [
    ["Comment convertir une photo de mon téléphone en PDF ?", "Ouvrez l'outil JPG en PDF dans le navigateur du téléphone, choisissez la photo dans votre galerie, cliquez sur « Créer le PDF » puis téléchargez le fichier. Il est enregistré dans vos fichiers."],
    ["Puis-je mettre plusieurs photos dans un seul PDF ?", "Oui. Ajoutez toutes les images, organisez-les par glisser-déposer : chaque image devient une page, dans l'ordre de la liste."],
    ["Pourquoi ma photo iPhone n'est-elle pas acceptée ?", "Elle est probablement au format HEIC, que l'outil ne lit pas. Choisissez « Le plus compatible » dans les réglages de l'appareil photo ou exportez la photo en JPG, puis réessayez."],
    ["La qualité de la photo est-elle réduite ?", "L'image est placée sur une page A4 sans déformation ni rognage. Si le PDF est trop lourd, vous pouvez le compresser ensuite, en vérifiant la lisibilité."],
    ["Mes photos sont-elles envoyées sur vos serveurs ?", "Non. La conversion se fait dans votre navigateur et les images restent sur votre appareil."],
  ],
  related: ['guide-photos-justificatifs-pdf-dossier-location.html', 'guide-reduire-taille-pdf-email.html', 'guide-fusionner-plusieurs-pdf.html'],
}

];
