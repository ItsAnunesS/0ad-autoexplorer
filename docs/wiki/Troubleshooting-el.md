<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/header.svg?v=39c2cdac907b" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/download.svg?v=a48fee1505a1" width="180" alt="Λήψη"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/guide.svg?v=7c162594726d" width="180" alt="Διαβάστε τον οδηγό"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/issues.svg?v=6f8a43c2c1d0" width="180" alt="Αναφέρετε ένα πρόβλημα"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/contribute.svg?v=7ff4a14fadc0" width="180" alt="Συνεισφέρετε"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gr.svg" width="34" height="26" alt="Ελληνικά" title="Ελληνικά"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Γλώσσες">🌐</a></p>

<!-- presentation:end -->

# Αντιμετώπιση προβλημάτων

## Λείπει το κουμπί ΑΥΤ

Βεβαιωθείτε ότι το Auto Explorer είναι ενεργοποιημένο μετά το βασικό παιχνίδι, κάντε επανεκκίνηση και επιλέξτε ιδιόκτητο ιππικό ή ένα Προσκοπικό πλοίο. Εξαιρούνται άλλα πλοία, έφιπποι έμποροι και μονάδες ξηράς μη ιππικού. Οι μικτές επιλογές εμφανίζουν την εντολή όταν υπάρχουν κατάλληλοι ανιχνευτές. Το σήμα μπορεί να μεταφραστεί στη γλώσσα του παιχνιδιού σας.

## Μη συμβατό ή λείπει mod

Χρησιμοποιήστε το 0 A.D. 0.28.0. Ενεργοποιήστε το βασικό παιχνίδι και το Auto Explorer μαζί. Για μη αυτόματες εγκαταστάσεις, επιβεβαιώστε ότι το `local-autoscout/mod.json` υπάρχει απευθείας στον κατάλογο των mods χρήστη. Κάντε λήψη της αντίστοιχης έκδοσης αντί να αλλάξετε τα μεταδεδομένα εξάρτησής της.

## Ο Scout κάνει παύση ή σταματά

Μια ομάδα μπορεί να περιμένει για ανασυγκρότηση, ένα αποκλεισμένο μέλος ή μια διαδρομή. Μια μη αυτόματη παραγγελία ακυρώνει την εξερεύνηση για τους παραλήπτες της. Η πλήρης εξερεύνηση ή η έλλειψη προσβάσιμων προορισμών μπορεί να το σταματήσει. Το ιππικό δεν μπορεί να διασχίσει το νερό. Τα Προσκοπικά Πλοία χρειάζονται αρκετά βαθιά νερά με εξερευνημένο περιθώριο κοντά στους στόχους τους και δεν μπορούν να διασχίσουν ξηρά μεταξύ αποσυνδεδεμένων θαλασσών ή λιμνών. Ένα ναυτικό απόσπασμα μπορεί επίσης να περιμένει ένα πιο αργό μέλος. Ανατρέξτε στην ενότητα [Χρήση](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-el) για την αναμενόμενη συμπεριφορά.

Εάν η εξερεύνηση σταματά επανειλημμένα παρά την προσβάσιμη ανεξερεύνητη γη και χωρίς μη αυτόματες εντολές, αναφέρετε τον χάρτη, τις εκδόσεις παιχνιδιού και mod, τις επιλεγμένες μονάδες, τα βήματα αναπαραγωγής και τα σχετικά αρχεία καταγραφής. Μην υποθέτετε ότι κάθε στάση έχει την ίδια αιτία.

## Το πρόγραμμα ενημέρωσης παραλείπει μια κυκλοφορία

Κλείστε το παιχνίδι μετά την αποθήκευση και, στη συνέχεια, εκτελέστε το `--check` ή το `--update`. Ελέγξτε τη συνδεσιμότητα και τη συμβατότητα του παιχνιδιού. Ένα πρόγραμμα ενημέρωσης κεντρικού υπολογιστή έκδοσης 0.2.0 χρειάζεται μη αυτόματη επανεγκατάσταση για να μπορέσει να δεχτεί καταλόγους μετάφρασης. Οι αποτυχημένες ενημερώσεις διατηρούν το εγκατεστημένο mod. Ανατρέξτε στην ενότητα [Αυτόματες ενημερώσεις](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-el).

## Προβλήματα θέσης ποντικιού ή γραφικών

Αυτό το mod δεν διαμορφώνει την κλιμάκωση της οθόνης, τη λειτουργία παραθύρου, τα προγράμματα οδήγησης ή την επιλογή GPU. Αυτά τα ζητήματα απαιτούν ξεχωριστή διάγνωση παιχνιδιών και επιτραπέζιων υπολογιστών. Αναφέρετε την πλατφόρμα, την έκδοση του παιχνιδιού, τη λειτουργία εμφάνισης, την ανάλυση, την κλιμάκωση και εάν το πρόβλημα παρουσιάζεται και με το Auto Explorer απενεργοποιημένο. Μην αντικαθιστάτε τις ρυθμίσεις γραφικών ως συντόμευση αντιμετώπισης προβλημάτων mod.

## Καταγραφή και υποστήριξη

Στο τυπικό προφίλ Linux Flatpak, τα αρχεία καταγραφής βρίσκονται συνήθως κάτω από το `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Οι προσαρμοσμένες διαδρομές μπορεί να διαφέρουν. Ελέγξτε τα αρχεία καταγραφής πριν τα κοινοποιήσετε και αφαιρέστε προσωπικά δεδομένα. Χρησιμοποιήστε τα [πρότυπα ζητήματος](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) για αναπαραγώγιμες αναφορές.
