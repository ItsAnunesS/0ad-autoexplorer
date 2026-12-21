<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/hero.svg?v=318c040a2da3" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/download.svg?v=a48fee1505a1" width="180" alt="Λήψη"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/guide.svg?v=7c162594726d" width="180" alt="Διαβάστε τον οδηγό"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/issues.svg?v=6f8a43c2c1d0" width="180" alt="Αναφέρετε ένα πρόβλημα"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/contribute.svg?v=7ff4a14fadc0" width="180" alt="Συνεισφέρετε"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gr.svg" width="34" height="26" alt="Ελληνικά" title="Ελληνικά"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Γλώσσες">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/scout.svg?v=63591d3c25e2" width="270" alt="Ένας πρόσκοπος"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/squad.svg?v=7e79614aa116" width="270" alt="Μετακινηθείτε μαζί"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/control.svg?v=2d066015d210" width="270" alt="Έχετε τον έλεγχο"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Το Auto Explorer προσθέτει αυτόματη εξερεύνηση για ιδιόκτητο ιππικό και πλοία προσκόπων στο **0 A.D. 0.28.0**. Στείλτε έναν ανιχνευτή ή επιλέξτε πολλούς για να εξερευνήσετε μαζί. Αυτό το ανεξάρτητο μοντέλο κοινότητας έχει άδεια από το MIT.

## Ξεκινήστε εδώ

| Τεκμηρίωση | Σκοπός |
| --- | --- |
| [Εγκατάσταση](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-el) | εγκαταστήστε το mod και ενεργοποιήστε τις εξαρτήσεις του. |
| [Χρήση](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-el) | εξερευνήστε μόνοι σας, χρησιμοποιήστε ομάδες και συνεχίστε τον χειροκίνητο έλεγχο. |
| [Αυτόματες ενημερώσεις](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-el) | προαιρετική ενσωμάτωση Linux Flatpak launcher. |
| [Αντιμετώπιση προβλημάτων](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-el) | εντολές που λείπουν, μη συμβατά mods και διακοπτόμενη εξερεύνηση. |
| [Τοπική προσαρμογή](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-el) | μεταφράσεις παιχνιδιών και μεταφρασμένες σελίδες Wiki. |
| [Ανάπτυξη](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el) | αρχιτεκτονική, δοκιμές, συνεισφορές και εκδόσεις. |

## Υποστηριζόμενη συμπεριφορά

Μόνο ιδιόκτητο ιππικό και πλοία με κλάσεις `Ship` και `ScoutShip` μπορούν να εξερευνήσουν. Εξαιρούνται οι έφιπποι έμποροι, τα αλιευτικά, τα εμπορικά πλοία, τα άλλα πολεμικά πλοία και οι ξένες μονάδες. Οι μικτές επιλογές δημιουργούν ξεχωριστές ομάδες ξηράς και ναυτικού και αφήνουν μη επιλέξιμες μονάδες στα υπάρχοντα καθήκοντά τους. Οι μη αυτόματες εντολές ακυρώνουν την εξερεύνηση μόνο για τους παραλήπτες τους.

Οι ομάδες ξηράς χρησιμοποιούν τον σχηματισμό κλειστής στήλης του παιχνιδιού. Τα ναυτικά τμήματα μοιράζονται προορισμούς μέσω της εγγενούς μετακίνησης πλοίων και περιμένουν ή ανασυντάσσονται για να παραμείνουν μαζί. Οι πρόσκοποι ακολουθούν τα ήδη εξερευνημένα όρια εδάφους χωρίς να αποκαλύπτουν κρυφές πληροφορίες. Τα πλοία στοχεύουν σε νερό βάθους τουλάχιστον ενός μέτρου με εξερευνημένο περιθώριο ακτών, συμπεριλαμβανομένων προσβάσιμων θαλασσών, ποταμών και λιμνών. Το εγγενές μονοπάτι χειρίζεται διαδρομές και εμπόδια. οι αποκλεισμένοι προορισμοί δοκιμάζονται ξανά. Οι ιδιοκτήτες θεραπεύσιμοι στρατιώτες και οι χωρικοί μπορούν αυτόματα να υποχωρήσουν στον πλησιέστερο συμβατό δικό τους θεραπευτή με 30% υγεία και να συνεχίσουν τις προηγούμενες εργασίες τους στο 85%. Τόσο τα όρια όσο και το χαρακτηριστικό είναι διαμορφώσιμα. Οι εξερευνητές διακόπτουν την εξερεύνηση κατά τη διάρκεια της ανάκαμψης και μετά επανέρχονται στην ομάδα τους. Τρεις λειτουργίες δρομολόγησης, κατάσταση επιλογής και ορατές ειδοποιήσεις ανακάλυψης βοηθούν στη διαχείριση του εντοπισμού. Το Multiplayer παραμένει μη επικυρωμένο και απαιτεί αντίστοιχες λειτουργίες.

Η αυτόματη συλλογή θησαυρού είναι ενεργοποιημένη για ενεργούς εξερευνητές. Ένα μέλος της ομάδας συλλέγει κοντινά ορατά σεντούκια, φορτίο και θησαυρούς ναυαγίων στους οποίους μπορεί να φτάσει η εγγενής κίνηση και μετά επανέρχεται στην εξερεύνηση. Απενεργοποιήστε τη συλλογή στις επιλογές του AutoExplorer. Τα διακοσμητικά ναυάγια και τα συνηθισμένα κοιτάσματα πόρων δεν είναι θησαυροί.

Η μνήμη ζημιών και η αξιολόγηση του ορατού κινδύνου εχθρού βοηθούν τους εξερευνητές να αποφεύγουν επικίνδυνες περιοχές και παρακάμψεις θησαυρών. Και τα δύο μπορούν να διαμορφωθούν στις επιλογές του AutoExplorer. Εάν δεν υπάρχει ασφαλής γνωστός προορισμός, η ομάδα περιμένει και προσπαθεί ξανά αντί να τερματίσει την εξερεύνηση.

Οι συμπληρωματικές διαδρομές βοηθούν χωριστές ομάδες να καλύπτουν διαφορετικές περιοχές. Τα τμήματα ξηράς και ύδατος συντονίζονται ανεξάρτητα χρησιμοποιώντας τους τρέχοντες προορισμούς, τους διαδρόμους διαδρομής και την πρόσφατη παρατηρούμενη κίνηση. Ο συντονισμός είναι ενεργοποιημένος από προεπιλογή, με ρυθμιζόμενη μνήμη διαχωρισμού και κάλυψης. Τα στενά περάσματα και τα περιορισμένα ασφαλή σύνορα μπορούν ακόμα να μοιραστούν.

## Γλώσσες τεκμηρίωσης

Τα Αγγλικά είναι η προεπιλεγμένη και κανονική τεκμηρίωση. Ο επιλογέας γλώσσας παρέχει τα ίδια επτά θέματα τεκμηρίωσης στα Αγγλικά των ΗΠΑ και και τις 27 τοπικές ρυθμίσεις μετάφρασης που υποστηρίζονται από το mod, συμπεριλαμβανομένων των βρετανικών αγγλικών. Οι εκδόσεις Wiki χρησιμοποιούν τη λίστα τοπικών ρυθμίσεων στο `docs/wiki-locales.json`, ελέγχεται σε σχέση με τους πραγματικούς καταλόγους mod. Οι σελίδες δεν αλλάζουν αυτόματα με βάση το GitHub ή τη γλώσσα του παιχνιδιού σας.

Δημιουργήθηκαν νέες μεταφρασμένες εκδόσεις με αυτοματοποιημένη μετάφραση και χρειάζονται έλεγχο από άπταιστα ομιλητές. Οι έλεγχοι κάλυψης και πλοήγησης δεν αποδεικνύουν γλωσσική ακρίβεια.

[Κυκλοφορίες](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Κωδικός πηγής](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Αναφορά προβλήματος](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
