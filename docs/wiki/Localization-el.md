<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/header.svg?v=39c2cdac907b" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/download.svg?v=a48fee1505a1" width="180" alt="Λήψη"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/guide.svg?v=7c162594726d" width="180" alt="Διαβάστε τον οδηγό"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/issues.svg?v=6f8a43c2c1d0" width="180" alt="Αναφέρετε ένα πρόβλημα"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/el/contribute.svg?v=7ff4a14fadc0" width="180" alt="Συνεισφέρετε"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-el"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gr.svg" width="34" height="26" alt="Ελληνικά" title="Ελληνικά"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Γλώσσες">🌐</a></p>

<!-- presentation:end -->

> Αρχική αυτοματοποιημένη μετάφραση. Απαιτείται ακόμη κριτική από άπταιστα ομιλητές.

# Εντοπισμός

## Στο παιχνίδι

Το κείμενο εντολής χρόνου εκτέλεσης χρησιμοποιεί το `translateWithContext("Auto Explorer", "Complete English message")`. Το παιχνίδι επιλέγει την ενεργή τοπική ρύθμιση και παρέχει το αγγλικό εναλλακτικό. Οι ατομικές ενέργειες, η ομάδα και οι ενέργειες στοπ είναι ξεχωριστά πλήρη μηνύματα. Τα μεταφρασμένα τμήματα δεν πρέπει να ενώνονται για τη δημιουργία γραμματικών προτάσεων.

Το `mod/l10n/` περιέχει καταλόγους και για τις 27 τοπικές ρυθμίσεις μετάφρασης που αποστέλλονται στην υποστηριζόμενη έκδοση 0 A.D. 0.28.0. Αγγλικά ΗΠΑ είναι η πηγή. Οι αρχικές μεταφράσεις χρειάζονται έλεγχο από άπταιστα ομιλητές. Το όνομα του mod και τα μεταδεδομένα παραμένουν αγγλικά επειδή ο επιλογέας mod εμφανίζει τα μεταδεδομένα αυτολεξεί. Η έξοδος CLI του προγράμματος ενημέρωσης κεντρικού υπολογιστή παραμένει επίσης αγγλική.

Μετά την αλλαγή των μηνυμάτων πηγής:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Ενημερώστε κάθε αρχείο PO σε γλώσσα προορισμού πριν από την επικύρωση. Οι έλεγχοι απορρίπτουν μπαγιάτικα πρότυπα, μηνύματα που λείπουν ή απαρχαιωμένα, κενές μεταφράσεις, διπλές εγγραφές και ασαφείς εγγραφές. Το `msgfmt --check` παρέχει έναν πρόσθετο έλεγχο σύνταξης λήψης κειμένου όταν είναι διαθέσιμος. Ο εγγενής ανιχνευτής GUI ελέγχει την πραγματική φόρτωση και εναλλακτικό λεξικό. δεν αποδεικνύει γλωσσική ποιότητα.

## Στο Wiki

Οι αγγλικές σελίδες χρησιμοποιούν ονόματα χωρίς επίθημα, με το `Home` ως σημείο εισόδου. Κάθε άλλη υποστηριζόμενη τοπική ρύθμιση έχει ένα πλήρες σύνολο σελίδων με επίθημα τοπικής ρύθμισης, για παράδειγμα `Installation-pt-BR` και `Installation-ja`. Το Wiki καλύπτει τα Αγγλικά των ΗΠΑ καθώς και κάθε τοπική γλώσσα με έναν κατάλογο PO στο `mod/l10n/`, συμπεριλαμβανομένων των βρετανικών αγγλικών. Το `docs/wiki-locales.json` καταγράφει ονόματα μητρικών γλωσσών και σταθερά επιθήματα σελίδων. Η κοινόχρηστη πλαϊνή γραμμή παρουσιάζει πρώτα τα αγγλικά θέματα, ακολουθούμενα από τα σημεία εισαγωγής γλώσσας.

Κάθε σελίδα περιεχομένου συνδέεται με την αγγλική της έκδοση και τον επιλογέα γλώσσας του θέματος στη σελίδα Γλώσσες. Αυτός ο επιλογέας συνδέεται απευθείας με το ίδιο θέμα σε κάθε γλώσσα. Το GitHub φιλοξενεί ξεχωριστές σελίδες. Αυτό το έργο παρέχει σαφή πλοήγηση αντί για αυτόματη ανίχνευση τοπικών ρυθμίσεων. Οι μεταφράσεις Wiki διατηρούνται ως Markdown, ανεξάρτητα από το κείμενο του μηνύματος PO του παιχνιδιού, ενώ τα υποστηριζόμενα σύνολα τοπικών ρυθμίσεων πρέπει να ταιριάζουν.

Όταν προσθέτετε μια τοπική ρύθμιση τροποποιήσεων, ενημερώστε το μανιφέστο τοπικών ρυθμίσεων Wiki, μεταφράστε και τα επτά θέματα τεκμηρίωσης και ενημερώστε την πλοήγηση στη σελίδα, τον επιλογέα γλώσσας και την πλαϊνή γραμμή. Οι δοκιμές Wiki συγκρίνουν την κάλυψη με τους πραγματικούς καταλόγους mod, επικυρώνουν προορισμούς και τεχνικά παραδείγματα και απορρίπτουν τις εκδόσεις τοπικών ρυθμίσεων που λείπουν. Όταν αλλάζετε μια σελίδα, ενημερώστε κάθε υπάρχουσα μετάφραση πριν τη δημοσίευση. Οι αρχικές αυτοματοποιημένες μεταφράσεις χρειάζονται έλεγχο από άπταιστα ομιλητές. Οι αυτοματοποιημένοι έλεγχοι επαληθεύουν τη δομή και την κάλυψη, όχι το νόημα ή την ορολογία.

Πηγή και οδηγίες δημοσίευσης: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Ανάκτηση, λειτουργίες και ανακαλύψεις

Η κατηγορία εγγενών επιλογών, η κατάσταση εξερεύνησης, οι ετικέτες λειτουργίας, η κατάσταση ανάκτησης και οι ειδοποιήσεις ανακάλυψης χρησιμοποιούν τους ίδιους καταλόγους με βάση τα συμφραζόμενα με την εντολή εξερεύνησης. Διατηρήστε τα ονομασμένα σύμβολα θέσης συντεταγμένων ακριβώς κατά τη μετάφραση των ειδοποιήσεων. Τα κλειδιά διαμόρφωσης, τα αναγνωριστικά εντολών δικτύου και οι κωδικοί κατάστασης προσομοίωσης παραμένουν στα Αγγλικά. δεν είναι ετικέτες που απευθύνονται στον χρήστη.
