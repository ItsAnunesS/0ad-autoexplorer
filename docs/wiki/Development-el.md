<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/download.svg" width="180" alt="Λήψη"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/guide.svg" width="180" alt="Διαβάστε τον οδηγό"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/issues.svg" width="180" alt="Αναφέρετε ένα πρόβλημα"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/contribute.svg" width="180" alt="Συνεισφέρετε"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gr.svg" width="34" height="26" alt="Ελληνικά" title="Ελληνικά"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Γλώσσες">🌐</a></p>

<!-- presentation:end -->

> Αρχική αυτοματοποιημένη μετάφραση. Απαιτείται ακόμη κριτική από άπταιστα ομιλητές.

# Ανάπτυξη

Χρησιμοποιήστε τα Node.js 24 και Python 3. Προτιμήστε το Docker για αναπαραγόμενους τοπικούς ελέγχους. Το mod δεν έχει εξαρτήσεις χρόνου εκτέλεσης npm. Τα εργαλεία έκδοσης είναι καρφιτσωμένες εξαρτήσεις ανάπτυξης.

## Αρχιτεκτονική

| Μονοπάτι | Ευθύνη |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Ορατότητα εντολών, επιλογή ιππικού και εγγενείς τοπικές συμβουλές εργαλείων |
| `mod/simulation/components/zz_local_autoscout.js` | Ερωτήματα ντετερμινιστικής δρομολόγησης, ομάδων, ακύρωσης και αξιόπιστης κατάστασης GUI |
| `mod/l10n/` | Εγγενείς κατάλογοι και πρότυπο gettext |
| `updater/` | Προαιρετικό εξωτερικό πρόγραμμα ενημέρωσης εκτοξευτή Flatpak |
| `tests/` | Έλεγχοι μονάδας, συσκευασίας, ενημέρωσης, τοπικής προσαρμογής και Wiki. ανιχνευτές κινητήρα μιας χρήσης |
| `docs/wiki/` | Έλεγχος πηγών σελίδας Wiki, συμπεριλαμβανομένων όλων των υποστηριζόμενων τοπικών εκδόσεων |

Επαναχρησιμοποίηση εγγενών API κίνησης και σχηματισμού. Διατηρήστε τη δρομολόγηση ντετερμινιστική, κατάσταση σειριοποίησης και επεξεργασία περιορισμένη. Μην επιθεωρείτε κρυφό έδαφος, μην εκδίδετε εντολές σε ξένες μονάδες και μην εισάγετε την εκτέλεση κώδικα κεντρικού υπολογιστή που έχετε λάβει.

## Απαιτούμενοι έλεγχοι

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Οι αλλαγές προσομοίωσης χρειάζονται επίσης μια πραγματική δοκιμή 0 A.D. 0.28.0 όταν είναι διαθέσιμη. Οι ανιχνευτές μιας χρήσης δεν πρέπει να αποστέλλονται. Εκτελέστε ανιχνευτές εντοπισμού κατά την αλλαγή της ενσωμάτωσης εγγενούς εντοπισμού. Καταγράψτε τι πέρασε και τι δεν μπόρεσε να τρέξει.

## Κάθε αλλαγή κωδικού

Προσθέστε ουσιαστικές αυτοματοποιημένες δοκιμές για την αλλαγμένη συμπεριφορά ή σύμβαση, συμπεριλαμβανομένης της κάλυψης παλινδρόμησης για διορθώσεις. Ενημερώστε την επηρεαζόμενη υπάρχουσα τεκμηρίωση και τις σχετικές σελίδες του Αγγλικού Wiki στην ίδια αλλαγή. Ενημερώστε και τα μεταφρασμένα αντίστοιχα σε κάθε υποστηριζόμενη τοπική γλώσσα. Αυτή η απαίτηση ισχύει επίσης για εσωτερικές αλλαγές: τεκμηριώστε τις σχετικές συμβάσεις, περιορισμούς ή διαδικασίες επαλήθευσης. Η αναθεώρηση κώδικα πρέπει να περιλαμβάνει δοκιμές, υπάρχουσα τεκμηρίωση και ενημερώσεις Wiki. Η δήλωση τοπικής ρύθμισης Wiki πρέπει να ταιριάζει με τους καταλόγους παιχνιδιών. Οι δοκιμές ελέγχουν επίσης τεχνικά παραδείγματα και γλωσσική πλοήγηση.

Το κύριο αποθετήριο αποθηκεύει πηγές Wiki για έλεγχο. Αφού οι σταθερές αλλαγές φτάσουν στο `master`, ένας συντηρητής δημοσιεύει αυτές τις σελίδες στο ξεχωριστό αποθετήριο Git του Wiki και επαληθεύει τις ζωντανές σελίδες. Μην αντιμετωπίζετε τις επεξεργασίες μόνο στην πηγή ως ολοκληρωμένη δημοσίευση Wiki. Η διαδικασία δημοσίευσης είναι στο [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Εκδόσεις

Το `master` είναι σταθερό και το `dev` είναι ενσωμάτωση. Μείνετε στο τρέχον υποκατάστημά σας, εκτός εάν επιτρέπονται οι αλλαγές υποκαταστημάτων. Χρησιμοποιήστε συμβατικές δεσμεύσεις. Το επιτυχημένο CI στο `master` χρησιμοποιεί το release-it για να προσδιορίσει την έκδοση, να ενημερώσει τα μεταδεδομένα και το αρχείο καταγραφής αλλαγών, να δημιουργήσει μια ετικέτα και να δημοσιεύσει στοιχεία. Μην προσκρούετε με μη αυτόματο τρόπο εκδόσεις ή ετικέτες έκδοσης. Οι δεσμεύσεις μόνο για τεκμηρίωση δεν απαιτούν κυκλοφορία παιχνιδιού.

Δείτε [οδηγίες αποθετηρίου](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) και [οδηγίες συνεισφοράς](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Σχεδιασμός τεκμηρίωσης

Τα γραφικά της τεκμηρίωσης  και το μεταφρασμένο READMEs δημιουργούνται από τη δήλωση τοπικών ρυθμίσεων, το τοπικό αντίγραφο και το περιεχόμενο Wiki. Εκτελέστε τη δημιουργία τεκμηρίωσης μετά την επεξεργασία αυτών των πηγών. Η επικύρωση απορρίπτει την μπαγιάτικη έξοδο. Ελέγξτε κάθε γλώσσα όταν αλλάζετε κείμενο κάρτας ή πλοήγηση.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
