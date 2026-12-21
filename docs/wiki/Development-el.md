<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/header.svg?v=39c2cdac907b" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/download.svg?v=a48fee1505a1" width="180" alt="Λήψη"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/guide.svg?v=7c162594726d" width="180" alt="Διαβάστε τον οδηγό"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/issues.svg?v=6f8a43c2c1d0" width="180" alt="Αναφέρετε ένα πρόβλημα"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/contribute.svg?v=7ff4a14fadc0" width="180" alt="Συνεισφέρετε"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gr.svg" width="34" height="26" alt="Ελληνικά" title="Ελληνικά"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Γλώσσες">🌐</a></p>

<!-- presentation:end -->

# Ανάπτυξη

Χρησιμοποιήστε Node.js 24 και Python 3. Προτιμήστε το Docker για αναπαραγώγιμους τοπικούς ελέγχους. Το mod δεν έχει εξαρτήσεις χρόνου εκτέλεσης npm. Τα εργαλεία έκδοσης είναι καρφιτσωμένες εξαρτήσεις ανάπτυξης.

## Αρχιτεκτονική

| Μονοπάτι | Ευθύνη |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Ορατότητα εντολών, επιλέξιμο ιππικό και επιλογή πλοίων προσκόπων και εγγενείς τοπικές συμβουλές εργαλείων |
| `mod/simulation/components/zz_local_autoscout.js` | Ερωτήματα ντετερμινιστικής δρομολόγησης, ομάδων, ακύρωσης και αξιόπιστης κατάστασης GUI |
| `mod/l10n/` | Εγγενείς κατάλογοι και πρότυπο gettext |
| `updater/` | Προαιρετικό εξωτερικό πρόγραμμα ενημέρωσης εκκίνησης Flatpak |
| `tests/` | Έλεγχοι μονάδας, συσκευασίας, ενημέρωσης, τοπικής προσαρμογής και Wiki. ανιχνευτές κινητήρα μιας χρήσης |
| `docs/wiki/` | Έλεγχος πηγών σελίδας Wiki, συμπεριλαμβανομένων όλων των υποστηριζόμενων τοπικών εκδόσεων |

Επαναχρησιμοποίηση εγγενών API κίνησης. Το ιππικό χρησιμοποιεί εγγενείς σχηματισμούς. τα πλοία χρησιμοποιούν τον μηδενικό σχηματισμό και την εγγενή κατανεμημένη ομαδική κίνηση. Διαχωρισμός μεικτών επιλογών σε ανεξάρτητες χερσαίες και ναυτικές ομάδες. Χρησιμοποιήστε κάθε απόσταση κλάσης κίνησης πλοίου και τουλάχιστον ένα μέτρο νερού σε δείγματα γνωστού προορισμού. μην επιθεωρείτε ποτέ κρυμμένα δείγματα ακτών. Το εγγενές μονοπάτι επικυρώνει τις πραγματικές διαδρομές. Διατηρήστε ένα κοινό χρονόμετρο αναπαραγωγής και διατηρήστε το αποθηκευμένο ιππικό.

 Διατηρήστε τη δρομολόγηση ντετερμινιστική, κατάσταση σειριοποίησης και επεξεργασία περιορισμένη. Μην επιθεωρείτε κρυφό έδαφος, μην εκδίδετε εντολές σε ξένες μονάδες και μην εισάγετε την εκτέλεση κώδικα κεντρικού υπολογιστή που έχετε λάβει.

## Απαιτούμενοι έλεγχοι

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Οι αλλαγές προσομοίωσης χρειάζονται επίσης μια πραγματική δοκιμή 0 A.D. 0.28.0 όταν είναι διαθέσιμη. Το `tests/naval-probe.js` εκτελεί τρία πραγματικά Προσκοπικά Πλοία στο `scenarios/treasure_islands`, ελέγχει υδάτινους στόχους, συνοχή, πρόοδο εξερεύνησης, διαχωρισμό από το ιππικό, αμετάβλητες εντολές αλιείας και μερική χειροκίνητη ακύρωση. Τοποθετήστε το μετά το στοιχείο χρόνου εκτέλεσης σε μια δοκιμαστική λειτουργία μιας χρήσης και χρησιμοποιήστε ένα απομονωμένο προφίλ XDG. μην εγκαθιστάτε ποτέ ανιχνευτές στο mod παραγωγής. Οι ανιχνευτές μιας χρήσης δεν πρέπει να αποστέλλονται. Εκτελέστε ανιχνευτές εντοπισμού κατά την αλλαγή της ενσωμάτωσης εγγενούς εντοπισμού. Καταγράψτε τι πέρασε και τι δεν μπόρεσε να τρέξει.

## Κάθε αλλαγή κωδικού

Προσθέστε ουσιαστικές αυτοματοποιημένες δοκιμές για την αλλαγμένη συμπεριφορά ή σύμβαση, συμπεριλαμβανομένης της κάλυψης παλινδρόμησης για διορθώσεις. Ενημερώστε την επηρεαζόμενη υπάρχουσα τεκμηρίωση και τις σχετικές σελίδες του Αγγλικού Wiki στην ίδια αλλαγή. Ενημερώστε και τα μεταφρασμένα αντίστοιχα σε κάθε υποστηριζόμενη τοπική γλώσσα. Αυτή η απαίτηση ισχύει επίσης για εσωτερικές αλλαγές: τεκμηριώστε τις σχετικές συμβάσεις, περιορισμούς ή διαδικασίες επαλήθευσης. Η αναθεώρηση κώδικα πρέπει να περιλαμβάνει δοκιμές, υπάρχουσα τεκμηρίωση και ενημερώσεις Wiki. Η δήλωση τοπικής ρύθμισης Wiki πρέπει να ταιριάζει με τους καταλόγους παιχνιδιών. Οι δοκιμές ελέγχουν επίσης τεχνικά παραδείγματα και γλωσσική πλοήγηση.

Το κύριο αποθετήριο αποθηκεύει πηγές Wiki για έλεγχο. Αφού οι σταθερές αλλαγές φτάσουν στο `master`, ένας συντηρητής δημοσιεύει αυτές τις σελίδες στο ξεχωριστό αποθετήριο Git του Wiki και επαληθεύει τις ζωντανές σελίδες. Μην αντιμετωπίζετε τις επεξεργασίες μόνο στην πηγή ως ολοκληρωμένη δημοσίευση Wiki. Η διαδικασία δημοσίευσης είναι στο [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Εκδόσεις

Το `master` είναι σταθερό και το `dev` είναι ενσωμάτωση. Μείνετε στο τρέχον υποκατάστημά σας, εκτός εάν επιτρέπονται οι αλλαγές υποκαταστημάτων. Χρησιμοποιήστε το Conventional Commits. Το επιτυχημένο CI στο `master` χρησιμοποιεί το release-it για να προσδιορίσει την έκδοση, να ενημερώσει τα μεταδεδομένα και το αρχείο καταγραφής αλλαγών, να δημιουργήσει μια ετικέτα και να δημοσιεύσει στοιχεία. Μην προσκρούετε με μη αυτόματο τρόπο εκδόσεις ή ετικέτες έκδοσης. Οι δεσμεύσεις μόνο για τεκμηρίωση δεν απαιτούν κυκλοφορία παιχνιδιού.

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
