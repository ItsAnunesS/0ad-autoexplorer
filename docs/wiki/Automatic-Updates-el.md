<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/header.svg?v=39c2cdac907b" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/download.svg?v=a48fee1505a1" width="180" alt="Λήψη"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/guide.svg?v=7c162594726d" width="180" alt="Διαβάστε τον οδηγό"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/issues.svg?v=6f8a43c2c1d0" width="180" alt="Αναφέρετε ένα πρόβλημα"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/contribute.svg?v=7ff4a14fadc0" width="180" alt="Συνεισφέρετε"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gr.svg" width="34" height="26" alt="Ελληνικά" title="Ελληνικά"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Γλώσσες">🌐</a></p>

<!-- presentation:end -->

> Αρχική αυτοματοποιημένη μετάφραση. Απαιτείται ακόμη κριτική από άπταιστα ομιλητές.

# Αυτόματες ενημερώσεις

Το προαιρετικό εξωτερικό πρόγραμμα ενημέρωσης υποστηρίζει τα **Linux Flatpak** (`com.play0ad.zeroad`) και Python 3. Άλλες εγκαταστάσεις μπορούν να χρησιμοποιήσουν το πακέτο `.pyromod` με μη αυτόματο τρόπο. Εγκαταστήστε πρώτα το mod χρησιμοποιώντας το [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-el).

## Ενεργοποίηση ενσωμάτωσης εκκίνησης

Κάντε λήψη του `autoexplorer-updater.py` από την [τελευταία έκδοση](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) και εκτελέστε:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Η κανονική καταχώρηση επιτραπέζιου υπολογιστή 0 A.D. ελέγχει τις σταθερές εκδόσεις πριν ξεκινήσει το παιχνίδι. Οι άμεσες εντολές `flatpak run` παρακάμπτουν αυτόν τον εκκινητή. Δεν έχει εγκατασταθεί καμία υπηρεσία ή προγραμματισμένη εργασία.

## Έλεγχοι και ανάκτηση

Το πρόγραμμα ενημέρωσης ελέγχει την εγκατεστημένη έκδοση του παιχνιδιού, το άθροισμα ελέγχου κυκλοφορίας, τις διαδρομές αρχειοθέτησης και τα μεταδεδομένα. Δημιουργεί αντίγραφα ασφαλείας του παλιού mod πριν από την ενεργοποίηση και το επαναφέρει εάν η ενεργοποίηση αποτύχει. Αναβάλλει τις ενημερώσεις ενώ εκτελείται μια παρουσία παιχνιδιού, συμπεριλαμβανομένης της έναρξης ενός παιχνιδιού κατά τη λήψη. Μια εκκίνηση εκτός σύνδεσης διατηρεί το εγκατεστημένο mod και εξακολουθεί να ξεκινά το παιχνίδι.

Δεν εγκαθιστά προεκδόσεις, δεν υποβαθμίζει εκδόσεις, δεν αντικαθιστά ένα ταμείο ανάπτυξης ή ενημερώνει αυτόματα τον κωδικό ενημέρωσης κεντρικού υπολογιστή. Το HTTPS και η ιδιοκτησία του αποθετηρίου παρέχουν το όριο εμπιστοσύνης. τα αθροίσματα ελέγχου εντοπίζουν κατεστραμμένες λήψεις.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Αντίγραφα ασφαλείας: `~/.local/share/0ad-autoexplorer/backups/`.

## Αναβαθμίστε ένα παλαιότερο πρόγραμμα ενημέρωσης

Το πρόγραμμα ενημέρωσης v0.2.0 απορρίπτει πακέτα που περιέχουν `l10n/` και διατηρεί το τρέχον mod. Κάντε λήψη του τρέχοντος στοιχείου ενημέρωσης και εκτελέστε ξανά το `--install-launcher`. Το πρόγραμμα ενημέρωσης δεν εκτελεί ποτέ σκόπιμα τον ληφθέν κώδικα κεντρικού υπολογιστή για να αντικατασταθεί.

## Επαναφέρετε τον αρχικό εκκινητή

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Αυτό επαναφέρει την προηγούμενη καταχώρηση επιφάνειας εργασίας και δεν απεγκαταστήσει το mod. Ανατρέξτε στην ενότητα [Αντιμετώπιση προβλημάτων](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-el) για αποτυχίες ενημέρωσης.
