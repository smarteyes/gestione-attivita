/* Dizionario UI: IT (predefinita), EN, ZH. Ogni testo visibile passa da qui. */
window.GA = window.GA || {};
GA.dict = {
  it: {
    _name: "Italiano",
    nav: { home: "Home", tx: "Movimenti", accounts: "Conti", month: "Mese", year: "Anno", calendar: "Calendario", events: "Eventi", invoices: "Fatture", settings: "Impostazioni", users: "Utenti", profile: "Profilo", logout: "Esci", more: "Altro" },
    a: { save: "Salva", cancel: "Annulla", delete: "Elimina", close: "Chiudi", edit: "Modifica", add: "Aggiungi", search: "Cerca…", all: "Tutti", yes: "Sì", no: "No", confirmDelete: "Eliminare definitivamente?", back: "Indietro", next: "Avanti", skip: "Salta", finish: "Fine", apply: "Applica", import: "Importa", exportXlsx: "Esporta Excel", exportCsv: "Esporta CSV", filters: "Filtri", reset: "Azzera" },
    m: { saved: "Salvato", deleted: "Eliminato", empty: "Niente da mostrare", required: "Compila i campi obbligatori", noPerm: "Permesso negato", results: "risultati", date: "Data non valida", amount: "Importo non valido", transfer: "Giroconto non valido: conti diversi e importo > 0", dupName: "Esiste già un elemento con questo nome (maiuscole/minuscole non contano)", max: "Numero massimo raggiunto", inUse: "Elemento usato nei movimenti: non si può eliminare (puoi disattivarlo)", format: "Formato file non riconosciuto", imported: "Importati", noAccess: "Solo l'amministratore può modificare" },
    auth: { login: "Accedi", register: "Registrati", username: "Nome utente", password: "Password", password2: "Ripeti password", displayName: "Nome visualizzato", email: "Email", noAccount: "Non hai un account?", haveAccount: "Hai già un account?", badLogin: "Nome utente o password errati", exists: "Nome utente già esistente", mismatch: "Le password non coincidono", weak: "Password troppo corta (min. 8 caratteri)", disabled: "Account disattivato", regClosed: "Registrazione disabilitata dall'amministratore", changePwd: "Cambia password", oldPwd: "Password attuale", newPwd: "Nuova password", mustChange: "Imposta una nuova password per continuare.", pwdChanged: "Password aggiornata", localNote: "Versione locale: i dati restano in questo browser. La sicurezza reale richiede il backend.", firstRun: "Benvenuto", firstRunHint: "Primo avvio: crea l'account amministratore. Potrai aggiungere altri utenti dopo.", create: "Crea account" },
    tx: { in: "Entrata", out: "Spesa", ins: "Entrate", outs: "Spese", result: "Differenza", all: "Tutti", newIn: "Nuova entrata", newOut: "Nuova spesa", edit: "Modifica movimento", paid: "Pagata", planned: "Pianificata", paidF: "Stato", onlyPlanned: "Solo pianificate", onlyPaid: "Solo effettuate", date: "Data", account: "Conto", dept: "Attività", category: "Categoria", desc: "Descrizione", gross: "Importo (IVA inclusa)", vat: "Aliquota IVA", vatManual: "IVA (importo manuale)", ded: "IVA detraibile %", net: "Netto", vatAmt: "IVA", dedAmt: "IVA detraibile", notes: "Note", ref: "ID / riferimento", recurrence: "Ricorrenza", recTitle: "Aggiungi ricorrenza", first: "Prima data", end: "Data fine", freq: "Frequenza", preview: "Verranno creati {n} movimenti ({p} già passati = pagati, {f} futuri = pianificati)", created: "Creati {n} movimenti", defaultVat: "IVA predefinita", period: "Periodo", tapPaid: "Tocca per alternare pagata / pianificata", fromEvent: "Da evento", totals: "Totali filtrati", noCat: "Senza categoria", more: "Altri dettagli", count: "movimenti", confirmDel: "Eliminare il movimento?", today: "Oggi", yesterday: "Ieri", cal: "Calendario del mese", allMonth: "Tutto il mese", dayTotal: "Totale giorno", inclUnpaid: "Include entrate pianificate", sort: "Ordinati per data (più recenti prima)", planHint: "Le righe pianificate valgono 0 nel netto e nell'IVA, ma contano nella stima di liquidità.", monthInvoices: "Fatture del mese: {v} (di cui da pagare {y})", dayInvoices: "Fatture del giorno: {v} (di cui da pagare {y})" },
    period: { today: "Oggi", last7: "Ultimi 7 giorni", last30: "Ultimi 30 giorni", lastMonth: "Mese scorso", year: "Anno contabile corrente", all: "Sempre", q1: "1° trimestre", q2: "2° trimestre", q3: "3° trimestre", q4: "4° trimestre" },
    acc: { title: "Conti e giroconti", balance: "Saldo attuale", manual: "Saldo da estratto conto", check: "Verifica", ok: "Coincide", diff: "Differenza", income: "Entrate", expense: "Uscite", trIn: "Giroconti in", trOut: "Giroconti out", vatIn: "IVA in (rimborsi)", vatOut: "IVA out (versamenti)", opening: "Saldo iniziale", transfers: "Giroconti e IVA", newTransfer: "Nuovo giroconto", from: "Da", to: "Verso", amount: "Importo", vatPseudo: "IVA (Erario)", accounts: "Conti", cards: "Carte di credito", kind: "Tipo", kindAccount: "Conto", kindCard: "Carta di credito", cardHint: "Per le carte il saldo è il debito: spese − entrate − giroconti in + giroconti out + saldo iniziale.", periodHint: "Le colonne seguono il periodo scelto; il saldo attuale considera sempre tutti i movimenti pagati.", total: "Totale", setManual: "Inserisci saldo estratto conto" },
    dash: { month: "Dashboard mensile", year: "Dashboard annuale", inNet: "Entrate nette", outNet: "Spese nette", profit: "Profitto", vat: "IVA", vatPay: "da versare", vatRecover: "da recuperare", goal: "Obiettivo", goalReached: "Obiettivo raggiunto", goalMissing: "Mancano {v}", goalAbove: "{v} sopra l'obiettivo", liquidity: "Stima liquidità", liquidityHint: "Saldi iniziali + entrate − spese fino a fine periodo, comprese quelle pianificate", progress: "Avanzamento", vsPrev: "vs mese prec.", vsPrevYear: "vs anno prec.", perDay: "/ giorno lav.", daily: "Andamento giornaliero", breakeven: "Pareggio", goalDaily: "Obiettivo giornaliero", byCategory: "Categoria", byAccount: "Conto", prev: "Prec.", share: "%", scheduled: "Spese programmate", scheduledMonth: "Questo mese", scheduledAll: "Tutte", total: "Totale", best: "Mese migliore", worst: "Mese peggiore", averages: "Dati medi", monthly: "Mensile", perWd: "Per giorno lav.", patrimony: "Andamento patrimonio", monthsChart: "Entrate, spese e profitto", stats: "Statistiche mensili", allDepts: "Tutte le attività", smallCats: "Mostra anche le categorie sotto il 3%", other: "Altre", balanceNow: "Saldo disponibile", balanceHint: "Somma dei saldi di tutti i conti (movimenti pagati)", recent: "Ultimi movimenti", noGoal: "Nessun obiettivo", workdays: "giorni lav.", inGross: "Entrate (lordo)", outGross: "Spese (lordo)", profitNet: "Profitto netto", vatSales: "IVA sulle vendite", vatPurch: "IVA detraibile acquisti", prevYearNote: "Confronto con i totali dell'anno precedente inseriti nelle impostazioni", goalPct: "% obiettivo", seeMonth: "Dashboard del mese", incomeVsExp: "Entrate e spese" },
    cal: { title: "Calendario", workday: "Lavorativo", off: "Non lavorativo", setWeekdays: "Giorni lavorativi della settimana", applyYear: "Applica all'anno", applyMonth: "Applica al mese", tapHint: "Tocca un giorno per alternare lavorativo / non lavorativo.", scheduled: "Programmato", monthTot: "Totale mese", wdCount: "Giorni lavorativi" },
    inv: { title: "Fatture da pagare", homeTitle: "Fatture da pagare", new: "Nuova fattura", edit: "Modifica fattura", scan: "Scansiona", supplier: "Fornitore", number: "Numero", invoiceDate: "Data fattura", dueDate: "Scadenza", gross: "Totale (IVA inclusa)", net: "Imponibile", vat: "IVA", vatOther: "Altra aliquota", vatPct: "Aliquota %", category: "Categoria", account: "Conto previsto", notes: "Note", attach: "Allegato", open: "Da pagare", overdue: "Scadute", paid: "Pagate", all: "Tutte", toPay: "Da pagare", overdueTot: "Scaduto", markPaid: "Segna pagata", payDate: "Data pagamento", payAccount: "Conto di pagamento", payAmount: "Importo pagato", paidOn: "Pagata il {d}", remaining: "Residuo", partialHint: "Puoi pagare solo una parte: il residuo resta pianificato nella liquidità.", homeLine: "{v} · {n} scadute", dueCal: "Scadenza fattura", confirmDel: "Eliminare questa fattura? La spesa pianificata collegata verrà tolta; quelle già pagate restano nei movimenti.", fromInv: "Da fattura", empty: "Nessuna fattura", noMatch: "Nessuna fattura per questo fornitore", search: "Cerca fornitore…", allSuppliers: "Tutti i fornitori", found: "{n} fatture", saved: "Fattura salvata", marked: "Fattura segnata come pagata" },
    set: { general: "Azienda", company: "Nome azienda", companyInfo: "Indirizzo, P. IVA, contatti (stampati sulle ricevute)", fyStart: "Primo mese dell'anno contabile", currency: "Valuta", currencyHint: "Solo visualizzazione: nessuna conversione di cambio.", language: "Lingua", accounts: "Conti e carte", depts: "Attività / reparti", vat: "Aliquote IVA", ded: "Aliquote di detrazione IVA", name: "Nome", pct: "Percentuale", manual: "IVA manuale", categories: "Categorie", catIn: "Categorie entrate", catOut: "Categorie spese", icon: "Icona", active: "Attiva", need: "Necessaria", goals: "Obiettivi di profitto", goalsHint: "Obiettivo di profitto netto per ogni mese dell'anno contabile.", goalsAll: "Stesso importo per tutti i mesi", annualGoal: "Obiettivo annuale", prevYear: "Anno precedente", prevIn: "Entrate nette dell'anno precedente", prevOut: "Spese nette dell'anno precedente", prevHint: "Usati nel confronto della dashboard annuale finché non ci sono dati dell'anno precedente.", events: "Eventi → Entrate", eventsAuto: "Un pagamento ricevuto per un evento crea automaticamente un'Entrata collegata", eventsCat: "Categoria per le entrate da eventi", defaults: "Valori predefiniti", vatIn: "IVA predefinita entrate", vatOut: "IVA predefinita spese", dedDef: "Detraibilità predefinita spese", data: "Dati e backup", backup: "Backup completo (.json)", restore: "Ripristina backup", resetBook: "Svuota libro contabile", resetConfirm: "Eliminare tutti i movimenti, i conti e le impostazioni contabili? Gli utenti restano.", importHint: "Esporta in Excel/CSV i movimenti nel formato dell'app; lo stesso file Excel si può reimportare (le righe vengono aggiunte; conti e categorie sono abbinati per nome senza distinzione maiuscole/minuscole e creati se mancano).", about: "Informazioni", storage: "Archivio", users: "Utenti", allowReg: "Consenti la registrazione libera di nuovi utenti", addAccount: "Aggiungi conto", addCard: "Aggiungi carta", addDept: "Aggiungi attività", addVat: "Aggiungi aliquota", addCat: "Aggiungi categoria", wizard: "Riapri configurazione guidata", onlyAdmin: "Le impostazioni sono modificabili solo dall'amministratore.", version: "Versione {v}" },
    wiz: { title: "Configurazione iniziale", step: "Passo {n} di 5", s1: "Azienda e conti", s1h: "Nome dell'azienda, primo mese dell'anno contabile e conti di pagamento con il saldo iniziale.", s2: "Categorie", s2h: "Categorie di entrate e spese. Abbiamo inserito alcune voci generiche: rinominale, eliminale o aggiungine.", s3: "Obiettivi", s3h: "Obiettivo di profitto mensile (facoltativo). Lo trovi poi nella dashboard.", s4: "Movimenti", s4h: "Registra entrate e spese con il pulsante +. Le righe pianificate (non pagate) servono per scadenze e stima di liquidità. Per pagamenti periodici usa «Ricorrenza».", s5: "Dashboard", s5h: "La home mostra il mese corrente con il saldo. Dashboard mensile e annuale, calendario e conti sono nel menu.", done: "Inizia a usare l'app", sameGoal: "Stesso obiettivo per ogni mese" },
    u: { title: "Utenti", add: "Nuovo utente", role: "Ruolo", active: "Attivo", resetPwd: "Reimposta password", tempPwd: "Password temporanea (min. 8)", cantSelf: "Non puoi modificare o eliminare te stesso così", lastAdmin: "Serve almeno un amministratore attivo", lastLogin: "Ultimo accesso", createdBy: "Inserito da" },
    o: { role: { admin: "Amministratore", user: "Utente" }, freq: { weekly: "Settimanale", biweekly: "Bisettimanale", monthly: "Mensile", bimonthly: "Bimestrale", quarterly: "Trimestrale", semiannual: "Semestrale" } },
  },
  en: {
    _name: "English",
    nav: { home: "Home", tx: "Transactions", accounts: "Accounts", month: "Month", year: "Year", calendar: "Calendar", events: "Events", invoices: "Invoices", settings: "Settings", users: "Users", profile: "Profile", logout: "Sign out", more: "More" },
    a: { save: "Save", cancel: "Cancel", delete: "Delete", close: "Close", edit: "Edit", add: "Add", search: "Search…", all: "All", yes: "Yes", no: "No", confirmDelete: "Delete permanently?", back: "Back", next: "Next", skip: "Skip", finish: "Finish", apply: "Apply", import: "Import", exportXlsx: "Export Excel", exportCsv: "Export CSV", filters: "Filters", reset: "Reset" },
    m: { saved: "Saved", deleted: "Deleted", empty: "Nothing to show", required: "Please fill in the required fields", noPerm: "Permission denied", results: "results", date: "Invalid date", amount: "Invalid amount", transfer: "Invalid transfer: different accounts and amount > 0", dupName: "An item with this name already exists (case-insensitive)", max: "Maximum number reached", inUse: "Used by transactions: cannot be deleted (you can deactivate it)", format: "File format not recognised", imported: "Imported", noAccess: "Only the administrator can edit" },
    auth: { login: "Sign in", register: "Sign up", username: "Username", password: "Password", password2: "Repeat password", displayName: "Display name", email: "Email", noAccount: "No account yet?", haveAccount: "Already have an account?", badLogin: "Wrong username or password", exists: "Username already taken", mismatch: "Passwords do not match", weak: "Password too short (min. 8 characters)", disabled: "Account disabled", regClosed: "Sign-up disabled by the administrator", changePwd: "Change password", oldPwd: "Current password", newPwd: "New password", mustChange: "Set a new password to continue.", pwdChanged: "Password updated", localNote: "Local version: data stays in this browser. Real security requires the backend.", firstRun: "Welcome", firstRunHint: "First run: create the administrator account. You can add more users later.", create: "Create account" },
    tx: { in: "Income", out: "Expense", ins: "Income", outs: "Expenses", result: "Difference", all: "All", newIn: "New income", newOut: "New expense", edit: "Edit transaction", paid: "Paid", planned: "Planned", paidF: "Status", onlyPlanned: "Planned only", onlyPaid: "Paid only", date: "Date", account: "Account", dept: "Business unit", category: "Category", desc: "Description", gross: "Amount (VAT incl.)", vat: "VAT rate", vatManual: "VAT (manual amount)", ded: "Deductible VAT %", net: "Net", vatAmt: "VAT", dedAmt: "Deductible VAT", notes: "Notes", ref: "ID / reference", recurrence: "Recurring", recTitle: "Add recurring", first: "First date", end: "End date", freq: "Frequency", preview: "{n} transactions will be created ({p} past = paid, {f} future = planned)", created: "{n} transactions created", defaultVat: "Default VAT", period: "Period", tapPaid: "Tap to toggle paid / planned", fromEvent: "From event", totals: "Filtered totals", noCat: "No category", more: "More details", count: "transactions", confirmDel: "Delete this transaction?", today: "Today", yesterday: "Yesterday", cal: "Month calendar", allMonth: "Whole month", dayTotal: "Day total", inclUnpaid: "Includes planned income", sort: "Sorted by date (newest first)", planHint: "Planned rows count as 0 in net and VAT, but are included in the cash forecast.", monthInvoices: "Invoices this month: {v} (of which unpaid {y})", dayInvoices: "Invoices this day: {v} (of which unpaid {y})" },
    period: { today: "Today", last7: "Last 7 days", last30: "Last 30 days", lastMonth: "Last month", year: "Current financial year", all: "All time", q1: "Q1", q2: "Q2", q3: "Q3", q4: "Q4" },
    acc: { title: "Accounts & transfers", balance: "Current balance", manual: "Bank statement balance", check: "Check", ok: "Matches", diff: "Difference", income: "Income", expense: "Expenses", trIn: "Transfers in", trOut: "Transfers out", vatIn: "VAT in (refunds)", vatOut: "VAT out (payments)", opening: "Opening balance", transfers: "Transfers & VAT", newTransfer: "New transfer", from: "From", to: "To", amount: "Amount", vatPseudo: "VAT (tax office)", accounts: "Accounts", cards: "Credit cards", kind: "Type", kindAccount: "Account", kindCard: "Credit card", cardHint: "For cards the balance is the debt: expenses − income − transfers in + transfers out + opening balance.", periodHint: "Columns follow the selected period; the current balance always uses all paid transactions.", total: "Total", setManual: "Enter statement balance" },
    dash: { month: "Monthly dashboard", year: "Annual dashboard", inNet: "Net income", outNet: "Net expenses", profit: "Profit", vat: "VAT", vatPay: "to pay", vatRecover: "to recover", goal: "Goal", goalReached: "Goal reached", goalMissing: "{v} to go", goalAbove: "{v} above goal", liquidity: "Cash forecast", liquidityHint: "Opening balances + income − expenses up to period end, including planned ones", progress: "Progress", vsPrev: "vs prev. month", vsPrevYear: "vs prev. year", perDay: "/ working day", daily: "Daily trend", breakeven: "Break-even", goalDaily: "Daily goal", byCategory: "Category", byAccount: "Account", prev: "Prev.", share: "%", scheduled: "Scheduled expenses", scheduledMonth: "This month", scheduledAll: "All", total: "Total", best: "Best month", worst: "Worst month", averages: "Averages", monthly: "Monthly", perWd: "Per working day", patrimony: "Net worth trend", monthsChart: "Income, expenses and profit", stats: "Monthly statistics", allDepts: "All business units", smallCats: "Also show categories below 3%", other: "Other", balanceNow: "Available balance", balanceHint: "Sum of all account balances (paid transactions)", recent: "Latest transactions", noGoal: "No goal", workdays: "working days", inGross: "Income (gross)", outGross: "Expenses (gross)", profitNet: "Net profit", vatSales: "VAT on sales", vatPurch: "Deductible VAT on purchases", prevYearNote: "Compared with the previous-year totals entered in settings", goalPct: "% of goal", seeMonth: "Month dashboard", incomeVsExp: "Income and expenses" },
    cal: { title: "Calendar", workday: "Working day", off: "Day off", setWeekdays: "Working days of the week", applyYear: "Apply to year", applyMonth: "Apply to month", tapHint: "Tap a day to toggle working / day off.", scheduled: "Scheduled", monthTot: "Month total", wdCount: "Working days" },
    inv: { title: "Bills to pay", homeTitle: "Bills to pay", new: "New bill", edit: "Edit bill", scan: "Scan", supplier: "Supplier", number: "Number", invoiceDate: "Invoice date", dueDate: "Due date", gross: "Total (VAT incl.)", net: "Net amount", vat: "VAT", vatOther: "Other rate", vatPct: "Rate %", category: "Category", account: "Expected account", notes: "Notes", attach: "Attachment", open: "Unpaid", overdue: "Overdue", paid: "Paid", all: "All", toPay: "To pay", overdueTot: "Overdue", markPaid: "Mark as paid", payDate: "Payment date", payAccount: "Payment account", payAmount: "Amount paid", paidOn: "Paid on {d}", remaining: "Remaining", partialHint: "You can pay only part: the remainder stays planned in the cash forecast.", homeLine: "{v} · {n} overdue", dueCal: "Invoice due", confirmDel: "Delete this bill? The linked planned expense will be removed; already paid expenses stay in the ledger.", fromInv: "From invoice", empty: "No bills", noMatch: "No bills for this supplier", search: "Search supplier…", allSuppliers: "All suppliers", found: "{n} bills", saved: "Bill saved", marked: "Bill marked as paid" },
    set: { general: "Business", company: "Business name", companyInfo: "Address, VAT no., contacts (printed on receipts)", fyStart: "First month of the financial year", currency: "Currency", currencyHint: "Display only: no exchange-rate conversion.", language: "Language", accounts: "Accounts & cards", depts: "Business units", vat: "VAT rates", ded: "VAT deduction rates", name: "Name", pct: "Percentage", manual: "Manual VAT", categories: "Categories", catIn: "Income categories", catOut: "Expense categories", icon: "Icon", active: "Active", need: "Essential", goals: "Profit goals", goalsHint: "Net profit goal for each month of the financial year.", goalsAll: "Same amount for every month", annualGoal: "Annual goal", prevYear: "Previous year", prevIn: "Previous year net income", prevOut: "Previous year net expenses", prevHint: "Used in the annual comparison until previous-year data exists.", events: "Events → Income", eventsAuto: "A payment received for an event automatically creates a linked income entry", eventsCat: "Category for event income", defaults: "Defaults", vatIn: "Default income VAT", vatOut: "Default expense VAT", dedDef: "Default expense deductibility", data: "Data & backup", backup: "Full backup (.json)", restore: "Restore backup", resetBook: "Clear the books", resetConfirm: "Delete all transactions, accounts and accounting settings? Users are kept.", importHint: "Export transactions to Excel/CSV in the app's format; the same Excel file can be imported back (rows are added; accounts and categories are matched by name, case-insensitive, and created if missing).", about: "About", storage: "Storage", users: "Users", allowReg: "Allow anyone to sign up", addAccount: "Add account", addCard: "Add card", addDept: "Add unit", addVat: "Add rate", addCat: "Add category", wizard: "Reopen setup wizard", onlyAdmin: "Only the administrator can change settings.", version: "Version {v}" },
    wiz: { title: "Initial setup", step: "Step {n} of 5", s1: "Business & accounts", s1h: "Business name, first month of the financial year and payment accounts with their opening balance.", s2: "Categories", s2h: "Income and expense categories. We added a few generic ones: rename, delete or add more.", s3: "Goals", s3h: "Monthly profit goal (optional). You'll see it in the dashboard.", s4: "Transactions", s4h: "Record income and expenses with the + button. Planned (unpaid) rows are used for due dates and the cash forecast. Use “Recurring” for periodic payments.", s5: "Dashboard", s5h: "Home shows the current month with the balance. Monthly and annual dashboards, calendar and accounts are in the menu.", done: "Start using the app", sameGoal: "Same goal for every month" },
    u: { title: "Users", add: "New user", role: "Role", active: "Active", resetPwd: "Reset password", tempPwd: "Temporary password (min. 8)", cantSelf: "You cannot change or delete yourself this way", lastAdmin: "At least one active administrator is required", lastLogin: "Last sign-in", createdBy: "Entered by" },
    o: { role: { admin: "Administrator", user: "User" }, freq: { weekly: "Weekly", biweekly: "Every 2 weeks", monthly: "Monthly", bimonthly: "Every 2 months", quarterly: "Quarterly", semiannual: "Every 6 months" } },
  },
  zh: {
    _name: "中文",
    nav: { home: "首页", tx: "收支", accounts: "账户", month: "月度", year: "年度", calendar: "日历", events: "活动", invoices: "发票", settings: "设置", users: "用户", profile: "个人资料", logout: "退出", more: "更多" },
    a: { save: "保存", cancel: "取消", delete: "删除", close: "关闭", edit: "编辑", add: "添加", search: "搜索…", all: "全部", yes: "是", no: "否", confirmDelete: "确定永久删除？", back: "返回", next: "下一步", skip: "跳过", finish: "完成", apply: "应用", import: "导入", exportXlsx: "导出 Excel", exportCsv: "导出 CSV", filters: "筛选", reset: "重置" },
    m: { saved: "已保存", deleted: "已删除", empty: "暂无内容", required: "请填写必填项", noPerm: "没有权限", results: "条结果", date: "日期无效", amount: "金额无效", transfer: "转账无效：账户须不同且金额大于 0", dupName: "已存在同名项目（不区分大小写）", max: "已达到最大数量", inUse: "已被收支记录使用，无法删除（可停用）", format: "无法识别的文件格式", imported: "已导入", noAccess: "仅管理员可修改" },
    auth: { login: "登录", register: "注册", username: "用户名", password: "密码", password2: "重复密码", displayName: "显示名称", email: "邮箱", noAccount: "还没有账号？", haveAccount: "已有账号？", badLogin: "用户名或密码错误", exists: "用户名已存在", mismatch: "两次密码不一致", weak: "密码太短（至少 8 位）", disabled: "账号已停用", regClosed: "管理员已关闭注册", changePwd: "修改密码", oldPwd: "当前密码", newPwd: "新密码", mustChange: "请先设置新密码。", pwdChanged: "密码已更新", localNote: "本地版本：数据仅保存在此浏览器中。真正的安全需要后端服务器。", firstRun: "欢迎", firstRunHint: "首次使用：请创建管理员账号，之后可添加其他用户。", create: "创建账号" },
    tx: { in: "收入", out: "支出", ins: "收入", outs: "支出", result: "收支差额", all: "全部", newIn: "新增收入", newOut: "新增支出", edit: "编辑收支", paid: "已付", planned: "计划中", paidF: "状态", onlyPlanned: "仅计划中", onlyPaid: "仅已付", date: "日期", account: "账户", dept: "业务部门", category: "类别", desc: "说明", gross: "金额（含税）", vat: "增值税率", vatManual: "增值税（手动金额）", ded: "可抵扣税比例", net: "净额", vatAmt: "增值税", dedAmt: "可抵扣税额", notes: "备注", ref: "编号 / 参考", recurrence: "周期", recTitle: "添加周期收支", first: "首次日期", end: "结束日期", freq: "频率", preview: "将创建 {n} 条记录（{p} 条已过 = 已付，{f} 条未来 = 计划中）", created: "已创建 {n} 条记录", defaultVat: "默认税率", period: "期间", tapPaid: "点击切换 已付 / 计划中", fromEvent: "来自活动", totals: "筛选合计", noCat: "无类别", more: "更多信息", count: "条记录", confirmDel: "删除这条记录？", today: "今天", yesterday: "昨天", cal: "月历", allMonth: "整月", dayTotal: "当日合计", inclUnpaid: "含计划中收入", sort: "按日期排序（最新在前）", planHint: "计划中的记录在净额和税额中计为 0，但计入现金预测。", monthInvoices: "本月发票：{v}（其中待付 {y}）", dayInvoices: "当日发票：{v}（其中待付 {y}）" },
    period: { today: "今天", last7: "最近 7 天", last30: "最近 30 天", lastMonth: "上个月", year: "本会计年度", all: "全部时间", q1: "第一季度", q2: "第二季度", q3: "第三季度", q4: "第四季度" },
    acc: { title: "账户与转账", balance: "当前余额", manual: "对账单余额", check: "核对", ok: "一致", diff: "差额", income: "收入", expense: "支出", trIn: "转入", trOut: "转出", vatIn: "增值税退回", vatOut: "增值税缴纳", opening: "期初余额", transfers: "转账与增值税", newTransfer: "新增转账", from: "从", to: "到", amount: "金额", vatPseudo: "增值税（税务局）", accounts: "账户", cards: "信用卡", kind: "类型", kindAccount: "账户", kindCard: "信用卡", cardHint: "信用卡余额为欠款：支出 − 收入 − 转入 + 转出 + 期初余额。", periodHint: "各列按所选期间统计；当前余额始终包含全部已付记录。", total: "合计", setManual: "输入对账单余额" },
    dash: { month: "月度仪表盘", year: "年度仪表盘", inNet: "净收入", outNet: "净支出", profit: "利润", vat: "增值税", vatPay: "应缴", vatRecover: "可抵", goal: "目标", goalReached: "已达成目标", goalMissing: "还差 {v}", goalAbove: "超出目标 {v}", liquidity: "现金预测", liquidityHint: "期初余额 + 收入 − 支出（截至期末，含计划中）", progress: "进度", vsPrev: "较上月", vsPrevYear: "较上年", perDay: "/ 工作日", daily: "每日走势", breakeven: "盈亏平衡", goalDaily: "每日目标", byCategory: "类别", byAccount: "账户", prev: "上期", share: "%", scheduled: "计划支出", scheduledMonth: "本月", scheduledAll: "全部", total: "合计", best: "最佳月份", worst: "最差月份", averages: "平均数据", monthly: "每月", perWd: "每工作日", patrimony: "资产走势", monthsChart: "收入、支出与利润", stats: "月度统计", allDepts: "全部部门", smallCats: "显示占比低于 3% 的类别", other: "其他", balanceNow: "可用余额", balanceHint: "所有账户余额之和（已付记录）", recent: "最近收支", noGoal: "未设目标", workdays: "工作日", inGross: "收入（含税）", outGross: "支出（含税）", profitNet: "净利润", vatSales: "销项税", vatPurch: "可抵扣进项税", prevYearNote: "与设置中填写的上年合计比较", goalPct: "目标完成率", seeMonth: "月度仪表盘", incomeVsExp: "收入与支出" },
    cal: { title: "日历", workday: "工作日", off: "休息日", setWeekdays: "每周工作日", applyYear: "应用到全年", applyMonth: "应用到本月", tapHint: "点击日期切换工作日 / 休息日。", scheduled: "计划", monthTot: "本月合计", wdCount: "工作日数" },
    inv: { title: "待付发票", homeTitle: "待付发票", new: "新增发票", edit: "编辑发票", scan: "扫描", supplier: "供应商", number: "编号", invoiceDate: "发票日期", dueDate: "到期日", gross: "合计（含税）", net: "未税金额", vat: "增值税", vatOther: "其他税率", vatPct: "税率 %", category: "类别", account: "预计账户", notes: "备注", attach: "附件", open: "待付", overdue: "已逾期", paid: "已付", all: "全部", toPay: "待付", overdueTot: "逾期金额", markPaid: "标记已付", payDate: "付款日期", payAccount: "付款账户", payAmount: "付款金额", paidOn: "已于 {d} 付款", remaining: "余额", partialHint: "可以只付一部分：余额仍计入现金预测（计划中）。", homeLine: "{v} · {n} 笔逾期", dueCal: "发票到期", confirmDel: "删除这张发票？关联的计划支出将被移除；已付的支出仍保留在收支中。", fromInv: "来自发票", empty: "暂无发票", noMatch: "没有该供应商的发票", search: "搜索供应商…", allSuppliers: "全部供应商", found: "{n} 张发票", saved: "发票已保存", marked: "发票已标记为已付" },
    set: { general: "企业", company: "企业名称", companyInfo: "地址、税号、联系方式（打印在收据上）", fyStart: "会计年度起始月", currency: "货币", currencyHint: "仅用于显示，不做汇率换算。", language: "语言", accounts: "账户与信用卡", depts: "业务部门", vat: "增值税率", ded: "增值税抵扣比例", name: "名称", pct: "百分比", manual: "手动税额", categories: "类别", catIn: "收入类别", catOut: "支出类别", icon: "图标", active: "启用", need: "必要", goals: "利润目标", goalsHint: "会计年度每个月的净利润目标。", goalsAll: "每月相同金额", annualGoal: "年度目标", prevYear: "上一年度", prevIn: "上年净收入", prevOut: "上年净支出", prevHint: "在没有上年数据前，用于年度仪表盘的对比。", events: "活动 → 收入", eventsAuto: "收到活动付款时自动创建关联的收入记录", eventsCat: "活动收入的类别", defaults: "默认值", vatIn: "收入默认税率", vatOut: "支出默认税率", dedDef: "支出默认抵扣比例", data: "数据与备份", backup: "完整备份 (.json)", restore: "恢复备份", resetBook: "清空账本", resetConfirm: "删除所有收支、账户和会计设置？用户将保留。", importHint: "以本应用格式将收支导出为 Excel/CSV；同一 Excel 文件可重新导入（追加记录；账户和类别按名称匹配，不区分大小写，缺少时自动创建）。", about: "关于", storage: "存储", users: "用户", allowReg: "允许任何人注册", addAccount: "添加账户", addCard: "添加信用卡", addDept: "添加部门", addVat: "添加税率", addCat: "添加类别", wizard: "重新打开设置向导", onlyAdmin: "仅管理员可修改设置。", version: "版本 {v}" },
    wiz: { title: "初始设置", step: "第 {n} 步，共 5 步", s1: "企业与账户", s1h: "企业名称、会计年度起始月，以及各支付账户的期初余额。", s2: "类别", s2h: "收入和支出类别。我们预置了一些通用类别：可重命名、删除或新增。", s3: "目标", s3h: "每月利润目标（可选），将显示在仪表盘中。", s4: "收支记录", s4h: "用 + 按钮记录收入和支出。计划中（未付）的记录用于到期提醒和现金预测。定期付款请使用“周期”。", s5: "仪表盘", s5h: "首页显示本月概况和余额。月度、年度仪表盘、日历和账户在菜单中。", done: "开始使用", sameGoal: "每月目标相同" },
    u: { title: "用户", add: "新用户", role: "角色", active: "启用", resetPwd: "重置密码", tempPwd: "临时密码（至少 8 位）", cantSelf: "不能这样修改或删除自己", lastAdmin: "至少需要一个启用的管理员", lastLogin: "最近登录", createdBy: "录入人" },
    o: { role: { admin: "管理员", user: "用户" }, freq: { weekly: "每周", biweekly: "每两周", monthly: "每月", bimonthly: "每两个月", quarterly: "每季度", semiannual: "每半年" } },
  },
};
GA.i18n = {
  lang: null,
  init() { const s = localStorage.getItem("ga_lang"); this.lang = GA.config.languages.includes(s) ? s : GA.config.defaultLanguage; document.documentElement.lang = this.lang === "zh" ? "zh-CN" : this.lang; },
  set(l) { this.lang = l; localStorage.setItem("ga_lang", l); document.documentElement.lang = l === "zh" ? "zh-CN" : l; },
  t(path, vars) {
    const get = (d) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), d);
    let v = get(GA.dict[this.lang]); if (v == null) v = get(GA.dict.it); if (v == null) v = path;
    if (vars && typeof v === "string") v = v.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ""));
    return v;
  },
  locale() { return { it: "it-IT", en: "en-GB", zh: "zh-CN" }[this.lang]; },
};
GA.t = (p, v) => GA.i18n.t(p, v);

/* ---- Modulo EVENTI (stesso dizionario, unito alle lingue sopra) ---- */
(function () {
  const add = {
    it: {
      nav: { events: "Eventi" },
      o: {
        evStatus: { quote: "Preventivo", confirmed: "Confermato", completed: "Completato", cancelled: "Annullato" },
        evType: { wedding: "Matrimonio", birthday: "Compleanno", corporate: "Aziendale", party: "Festa", conference: "Conferenza", other: "Altro" },
        payKind: { deposit: "Acconto", installment: "Rata", balance: "Saldo" },
        payMethod: { cash: "Contanti", transfer: "Bonifico", card: "Carta", wechat: "WeChat Pay", alipay: "Alipay" },
      },
      ef: { code: "Codice", title: "Titolo evento", clientId: "Cliente", dateTime: "Data e ora", location: "Luogo", type: "Tipo evento", status: "Stato", total: "Prezzo concordato", balanceDue: "Scadenza saldo", owner: "Responsabile", activityIds: "Attività collegate", notes: "Note", paid: "Incassato", remaining: "Residuo" },
      cf: { name: "Nome / Ragione sociale", phone: "Telefono", email: "Email", wechat: "WeChat ID", notes: "Note" },
      pf: { kind: "Tipo pagamento", amount: "Importo", date: "Data", method: "Metodo", note: "Nota", receiptNo: "N. ricevuta" },
      ev: { overview: "Panoramica", list: "Eventi", clients: "Clienti", new: "Nuovo evento", edit: "Modifica evento", newClient: "Nuovo cliente", editClient: "Modifica cliente", payments: "Pagamenti", addPayment: "Registra pagamento", agreed: "Totale concordato (attivi)", collected: "Totale incassato", outstanding: "Da incassare", overdueN: "Saldi scaduti", outList: "Eventi con saldo da incassare", upcoming: "Prossimi eventi (30 giorni)", perMonth: "Incassi per mese (ultimi 12 mesi)", receipt: "Ricevuta", print: "Stampa / PDF", receiptTitle: "Ricevuta di pagamento", receivedFrom: "Ricevuto da", forEvent: "Per l'evento", amountReceived: "Importo ricevuto", paidToDate: "Totale versato a oggi", balanceLeft: "Saldo residuo", dueBy: "da versare entro il", signature: "Firma per ricevuta", thanks: "Grazie per la fiducia!", noPayments: "Nessun pagamento registrato", back: "← Eventi", inUse: "Il cliente ha eventi collegati: impossibile eliminarlo", amountErr: "Importo non valido", currency: "Valuta", fullyPaid: "Saldato", overdueBadge: "Saldo scaduto", eventsN: "Eventi", noClient: "— nessun cliente —", receiptLang: "Lingua ricevuta", exportEv: "Esporta Excel", details: "Dettagli", asEntry: "Registra anche come Entrata", linkedEntry: "Entrata collegata", delEntryToo: "Eliminare anche l'Entrata collegata?", entryHint: "L'entrata viene aggiornata se modifichi il pagamento." },
    },
    en: {
      nav: { events: "Events" },
      o: {
        evStatus: { quote: "Quote", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" },
        evType: { wedding: "Wedding", birthday: "Birthday", corporate: "Corporate", party: "Party", conference: "Conference", other: "Other" },
        payKind: { deposit: "Deposit", installment: "Installment", balance: "Final balance" },
        payMethod: { cash: "Cash", transfer: "Bank transfer", card: "Card", wechat: "WeChat Pay", alipay: "Alipay" },
      },
      ef: { code: "Code", title: "Event title", clientId: "Client", dateTime: "Date & time", location: "Location", type: "Event type", status: "Status", total: "Agreed price", balanceDue: "Balance due date", owner: "Manager", activityIds: "Linked activities", notes: "Notes", paid: "Paid", remaining: "Balance" },
      cf: { name: "Name / Company", phone: "Phone", email: "Email", wechat: "WeChat ID", notes: "Notes" },
      pf: { kind: "Payment type", amount: "Amount", date: "Date", method: "Method", note: "Note", receiptNo: "Receipt no." },
      ev: { overview: "Overview", list: "Events", clients: "Clients", new: "New event", edit: "Edit event", newClient: "New client", editClient: "Edit client", payments: "Payments", addPayment: "Record payment", agreed: "Total agreed (active)", collected: "Total collected", outstanding: "Outstanding", overdueN: "Overdue balances", outList: "Events with outstanding balance", upcoming: "Upcoming events (30 days)", perMonth: "Collected per month (last 12 months)", receipt: "Receipt", print: "Print / PDF", receiptTitle: "Payment receipt", receivedFrom: "Received from", forEvent: "For the event", amountReceived: "Amount received", paidToDate: "Total paid to date", balanceLeft: "Remaining balance", dueBy: "due by", signature: "Signature", thanks: "Thank you for your trust!", noPayments: "No payments recorded", back: "← Events", inUse: "This client has linked events and cannot be deleted", amountErr: "Invalid amount", currency: "Currency", fullyPaid: "Paid in full", overdueBadge: "Balance overdue", eventsN: "Events", noClient: "— no client —", receiptLang: "Receipt language", exportEv: "Export Excel", details: "Details", asEntry: "Also record as income", linkedEntry: "Linked income", delEntryToo: "Also delete the linked income entry?", entryHint: "The income entry is updated if you edit the payment." },
    },
    zh: {
      nav: { events: "活动" },
      o: {
        evStatus: { quote: "报价中", confirmed: "已确认", completed: "已完成", cancelled: "已取消" },
        evType: { wedding: "婚礼", birthday: "生日", corporate: "企业活动", party: "派对", conference: "会议", other: "其他" },
        payKind: { deposit: "定金", installment: "分期款", balance: "尾款" },
        payMethod: { cash: "现金", transfer: "银行转账", card: "银行卡", wechat: "微信支付", alipay: "支付宝" },
      },
      ef: { code: "编号", title: "活动名称", clientId: "客户", dateTime: "日期时间", location: "地点", type: "活动类型", status: "状态", total: "约定总价", balanceDue: "尾款截止日", owner: "负责人", activityIds: "关联任务", notes: "备注", paid: "已收", remaining: "未收" },
      cf: { name: "姓名 / 公司", phone: "电话", email: "邮箱", wechat: "微信号", notes: "备注" },
      pf: { kind: "付款类型", amount: "金额", date: "日期", method: "付款方式", note: "备注", receiptNo: "收据编号" },
      ev: { overview: "概览", list: "活动", clients: "客户", new: "新建活动", edit: "编辑活动", newClient: "新建客户", editClient: "编辑客户", payments: "收款记录", addPayment: "登记收款", agreed: "约定总额（有效）", collected: "已收总额", outstanding: "待收", overdueN: "尾款逾期", outList: "有待收余款的活动", upcoming: "近期活动（30 天内）", perMonth: "每月收款（近 12 个月）", receipt: "收据", print: "打印 / PDF", receiptTitle: "收款收据", receivedFrom: "付款人", forEvent: "活动", amountReceived: "本次收款", paidToDate: "累计已付", balanceLeft: "剩余尾款", dueBy: "截止日期", signature: "收款人签字", thanks: "感谢您的信任！", noPayments: "暂无收款记录", back: "← 活动", inUse: "该客户有关联活动，无法删除", amountErr: "金额无效", currency: "货币", fullyPaid: "已结清", overdueBadge: "尾款逾期", eventsN: "活动数", noClient: "— 无客户 —", receiptLang: "收据语言", exportEv: "导出 Excel", details: "详情", asEntry: "同时记为收入", linkedEntry: "关联收入", delEntryToo: "同时删除关联的收入记录？", entryHint: "修改付款时，收入记录会同步更新。" },
    },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k])) { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();
/* ---- CHIUSURA SERATA (Contanti / POS / Altro incasso) ---- */
(function () {
  const add = {
    it: { nav: { closing: "Chiusura serata" }, cl: { title: "Chiusura serata", intro: "Inserisci gli incassi della serata. Le righe vuote vengono ignorate.", Cash: "Contanti", Pos: "POS", Unpaid: "Altro incasso", editing: "La chiusura di questa data è già registrata: stai modificando quella.", total: "Totale serata", save: "Salva chiusura", saved: "Chiusura salvata", single: "Entrata singola", channels: "Chiusura serata", channelsHint: "Conto, categoria e aliquota IVA di ogni canale della chiusura serata. Altro incasso parte da IVA 0%.", channel: "Canale", todayDone: "Oggi: {v}", todayTodo: "Compila a fine serata", readOnly: "Questa chiusura è stata inserita da un altro utente: puoi solo consultarla.", setLink: "Imposta canali" } },
    en: { nav: { closing: "End-of-day closing" }, cl: { title: "End-of-day closing", intro: "Enter the takings of the day. Empty rows are skipped.", Cash: "Cash", Pos: "POS / card", Unpaid: "Other takings", editing: "A closing for this date already exists: you are editing it.", total: "Total of the day", save: "Save closing", saved: "Closing saved", single: "Single income", channels: "End-of-day closing", channelsHint: "Account, category and VAT rate for each end-of-day channel. Other takings default to 0% VAT.", channel: "Channel", todayDone: "Today: {v}", todayTodo: "Fill in at closing time", readOnly: "This closing was entered by another user: read only.", setLink: "Channel settings" } },
    zh: { nav: { closing: "每日结算" }, cl: { title: "每日结算", intro: "填写当天的营业收入，空行将被忽略。", Cash: "现金", Pos: "刷卡 POS", Unpaid: "其他收入", editing: "该日期的结算已存在：正在修改该结算。", total: "当日合计", save: "保存结算", saved: "结算已保存", single: "单笔收入", channels: "每日结算", channelsHint: "每日结算各渠道对应的账户、类别和税率。其他收入默认 0% 增值税。", channel: "渠道", todayDone: "今天：{v}", todayTodo: "营业结束时填写", readOnly: "该结算由其他用户录入：只读。", setLink: "渠道设置" } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();
/* ---- STILI GRAFICI (Impostazioni → Aspetto) ---- */
(function () {
  const add = {
    it: { set: { appearance: "Aspetto", appearanceHint: "Scegli lo stile dell'app. Viene salvato per il tuo utente: ognuno può avere il suo." }, th: { dark: "Scuro", darkD: "Sfondo quasi nero, carte grigie, accento lime e numeri ad alto contrasto.", paris: "Parigino", parisD: "Avorio e rosa nude Bare bliss, forme morbide e arrotondate come Oliva.", macaron: "Macaron", macaronD: "Pastelli da pasticceria su crema: pistacchio, lampone, lavanda, limone, pesca e menta; carte morbide a cuscino.", sage: "Oliva", sageD: "Verde ulivo e bianco caldo, forme morbide e arrotondate, atmosfera calma." } },
    en: { set: { appearance: "Appearance", appearanceHint: "Choose the app style. It is saved for your user: everyone can have their own." }, th: { dark: "Dark", darkD: "Near-black background, grey cards, lime accent and high-contrast numbers.", paris: "Parisian", parisD: "Ivory and Bare bliss nude pink, soft rounded shapes like Olive.", macaron: "Macaron", macaronD: "Patisserie pastels on cream: pistachio, raspberry, lavender, lemon, peach and mint; soft pillow cards.", sage: "Olive", sageD: "Olive green and warm white, soft rounded shapes, calm mood." } },
    zh: { set: { appearance: "外观", appearanceHint: "选择应用的风格。按用户保存：每个人都可以有自己的风格。" }, th: { dark: "深色", darkD: "近黑背景、灰色卡片、青柠强调色、高对比数字。", paris: "巴黎", parisD: "Bare bliss 象牙白与裸粉色，柔和圆润造型（与橄榄绿同款）。", macaron: "马卡龙", macaronD: "奶油底色上的甜点马卡龙色：开心果、覆盆子、薰衣草、柠檬、蜜桃与薄荷；柔软的抱枕式卡片。", sage: "橄榄", sageD: "橄榄绿与暖白色，柔和圆润的造型，宁静氛围。" } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();

/* ---- IMPORT ESTRATTO CONTO ---- */
(function () {
  const add = {
    it: { bk: {
      import: "Importa estratto conto", title: "Importa estratto conto", reading: "Sto leggendo l'estratto…",
      opening: "Saldo iniziale", closing: "Saldo finale", expected: "nell'estratto",
      mismatch: "I totali letti non coincidono con quelli dell'estratto: controlla l'elenco prima di confermare.",
      already: "Questo estratto risulta già importato il {d}. Le righe già presenti sono deselezionate.",
      account: "Conto su cui registrare", selNew: "Solo i nuovi", selNone: "Nessuno",
      nSel: "{n} da importare", dup: "Già presente", fresh: "Nuovo",
      exec: "eseguito il {d}", valuta: "Valuta",
      alignManual: "Salva il saldo finale come saldo da estratto conto (verifica in Conti)",
      confirm: "Importa i selezionati", saved: "Importati {n} movimenti", empty: "Nessun movimento trovato nel file"
    } },
    en: { bk: {
      import: "Import bank statement", title: "Import bank statement", reading: "Reading the statement…",
      opening: "Opening balance", closing: "Closing balance", expected: "on the statement",
      mismatch: "The totals I read do not match the statement: check the list before confirming.",
      already: "This statement was already imported on {d}. Rows already in the ledger are unchecked.",
      account: "Account to post to", selNew: "New only", selNone: "None",
      nSel: "{n} to import", dup: "Already present", fresh: "New",
      exec: "made on {d}", valuta: "Value date",
      alignManual: "Save the closing balance as the statement balance (for the Accounts check)",
      confirm: "Import selected", saved: "Imported {n} transactions", empty: "No transactions found in the file"
    } },
    zh: { bk: {
      import: "导入银行对账单", title: "导入银行对账单", reading: "正在读取对账单…",
      opening: "期初余额", closing: "期末余额", expected: "对账单上为",
      mismatch: "读取的合计与对账单不符：确认前请检查列表。",
      already: "此对账单已于 {d} 导入。已存在的行已取消勾选。",
      account: "入账账户", selNew: "仅新记录", selNone: "全不选",
      nSel: "将导入 {n} 笔", dup: "已存在", fresh: "新记录",
      exec: "发生于 {d}", valuta: "起息日",
      alignManual: "将期末余额保存为对账单余额（供账户核对）",
      confirm: "导入所选", saved: "已导入 {n} 笔", empty: "文件中未找到交易"
    } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();
/* ---- SCANSIONE SCONTRINI / FATTURE ---- */
(function () {
  const add = {
    it: { err: { quota: "Spazio del browser esaurito: esporta un backup ed elimina vecchie foto." }, sc: {
      title: "Scansiona scontrino/fattura", short: "Scansiona", camera: "Scatta foto", file: "Scegli immagine o PDF", fab: "Cosa vuoi registrare?",
      intro: "Fotografa lo scontrino o la fattura (anche PDF): leggo data, totale, IVA, fornitore e numero e ti preparo la spesa da controllare.",
      privacy: "La lettura avviene su questo dispositivo, senza internet. La foto resta allegata al movimento.",
      reading: "Sto leggendo il documento…", loading: "Preparo il lettore (solo la prima volta)…", offline: "Tutto in locale, nessun invio online.",
      review: "Controlla i dati letti", reviewHint: "Verifica i campi e conferma. I campi in giallo sono incerti.", check: "da controllare", confirm: "Conferma e salva",
      raw: "Testo letto dal documento", photo: "Foto del documento", viewPhoto: "Vedi foto del documento", missing: "Foto non trovata su questo dispositivo.",
      learned: "Categoria presa da una spesa precedente dello stesso fornitore", srcOcr: "Letto dalla foto", srcPdf: "Letto dal testo del PDF", srcRemote: "Letto dal server", vatRead: "IVA letta",
      needHttp: "La lettura automatica funziona quando l'app è aperta da un indirizzo web (anche locale), non come file. Vedi README.",
      badType: "Formato non supportato: usa una foto (JPG/PNG) o un PDF.", fail: "Non sono riuscito a leggere il documento: inserisci i dati a mano.", nothing: "Nessun testo riconosciuto: prova con più luce e il foglio dritto.",
      qmClosing: "Contanti, POS e altro incasso di oggi", qmOut: "Inserisci una spesa a mano", qmScan: "Fotografa: compilo io i campi", qmFile: "Foto o PDF già salvati", qmIn: "Un incasso fuori dalla chiusura",
      pay_cash: "pagato in contanti", pay_card: "pagato con carta/POS", pay_transfer: "pagamento con bonifico", pay_other: "altro pagamento" } },
    en: { err: { quota: "Browser storage is full: export a backup and delete old photos." }, sc: {
      title: "Scan receipt/invoice", short: "Scan", camera: "Take photo", file: "Choose image or PDF", fab: "What do you want to record?",
      intro: "Take a photo of the receipt or invoice (PDF works too): I read date, total, VAT, supplier and number and prepare the expense for you to check.",
      privacy: "Reading happens on this device, without internet. The photo stays attached to the entry.",
      reading: "Reading the document…", loading: "Preparing the reader (first time only)…", offline: "All local, nothing is sent online.",
      review: "Check the scanned data", reviewHint: "Check the fields and confirm. Yellow fields are uncertain.", check: "check", confirm: "Confirm and save",
      raw: "Text read from the document", photo: "Document photo", viewPhoto: "View document photo", missing: "Photo not found on this device.",
      learned: "Category taken from a previous expense from the same supplier", srcOcr: "Read from the photo", srcPdf: "Read from the PDF text", srcRemote: "Read by the server", vatRead: "VAT read",
      needHttp: "Automatic reading works when the app is opened from a web address (even local), not as a file. See README.",
      badType: "Unsupported format: use a photo (JPG/PNG) or a PDF.", fail: "Could not read the document: enter the data by hand.", nothing: "No text recognised: try with more light and the paper straight.",
      qmClosing: "Today's cash, POS and other takings", qmOut: "Enter an expense by hand", qmScan: "Take a photo: I fill in the fields", qmFile: "Saved photo or PDF", qmIn: "Income outside the closing",
      pay_cash: "paid in cash", pay_card: "paid by card/POS", pay_transfer: "paid by bank transfer", pay_other: "other payment" } },
    zh: { err: { quota: "浏览器存储空间已满：请导出备份并删除旧照片。" }, sc: {
      title: "扫描小票/发票", short: "扫描", camera: "拍照", file: "选择图片或 PDF", fab: "要记录什么？",
      intro: "拍下小票或发票（也支持 PDF）：自动读取日期、总额、增值税、供应商和单号，生成待确认的支出。",
      privacy: "识别在本设备上完成，无需联网。照片会附在该笔记录上。",
      reading: "正在识别单据…", loading: "正在准备识别器（仅首次）…", offline: "全部在本地处理，不上传。",
      review: "核对识别结果", reviewHint: "请核对后确认。黄色字段为不确定项。", check: "请核对", confirm: "确认并保存",
      raw: "识别出的文字", photo: "单据照片", viewPhoto: "查看单据照片", missing: "此设备上找不到照片。",
      learned: "分类取自同一供应商的以往支出", srcOcr: "从照片识别", srcPdf: "从 PDF 文字读取", srcRemote: "由服务器识别", vatRead: "识别的增值税",
      needHttp: "自动识别需要通过网址（本地也可）打开应用，不能直接打开文件。见 README。",
      badType: "不支持的格式：请使用照片（JPG/PNG）或 PDF。", fail: "无法识别该单据，请手动填写。", nothing: "未识别到文字：请在光线充足处把单据放平再试。",
      qmClosing: "今天的现金、刷卡和其他收入", qmOut: "手动录入支出", qmScan: "拍照，自动填写", qmFile: "已保存的照片或 PDF", qmIn: "结算以外的收入",
      pay_cash: "现金支付", pay_card: "刷卡/POS 支付", pay_transfer: "银行转账", pay_other: "其他支付" } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();
/* ---- SERVER (modalità online, più dispositivi) ---- */
(function () {
  const add = {
    it: { auth: { setupToken: "Codice di installazione", setupTokenHint: "Lo trovi nel file .env del server (SETUP_TOKEN). Serve solo per creare il primo amministratore.", company: "Nome dell'attività", tenant: "Codice azienda", tenantHint: "Solo se lo stesso nome utente esiste in più aziende.", serverNote: "I dati sono salvati sul server (connessione cifrata) e condivisi tra gli utenti e i dispositivi dell'azienda." },
      srv: { modeServer: "server", modeLocal: "solo questo dispositivo", migrateHint: "Per spostare i dati dall'app offline: nell'app offline Impostazioni → Dati e backup → Backup completo (.json), poi qui Ripristina. Gli utenti mantengono le loro password.", importConfirm: "Il ripristino SOSTITUISCE i dati di questa azienda sul server (movimenti, impostazioni, utenti, foto). Continuare?", imported: "Importati: {u} utenti, {f} foto",
        tenants: "Aziende (gestore della piattaforma)", tenantsHint: "Ogni azienda ha dati e utenti separati. L'amministratore creato dovrà cambiare la password al primo accesso.", tName: "Nome azienda", tAdmin: "Utente amministratore", tPwd: "Password temporanea", tCreate: "Crea azienda", tCreated: "Azienda creata: codice {c}", tUsers: "utenti", tTx: "movimenti", tDisable: "Sospendi", tEnable: "Riattiva",
        e_setupToken: "Codice di installazione errato.", e_tenantRequired: "Questo nome utente esiste in più aziende: indica il codice azienda.", e_network: "Server non raggiungibile: controlla la connessione.", e_rate: "Troppi tentativi: riprova tra qualche minuto.", e_tooLarge: "File troppo grande.", e_server: "Errore del server: riprova.", e_auth: "Sessione scaduta: accedi di nuovo.", e_tooLong: "Testo troppo lungo.", retry: "Riprova", modeCloud: "online (Supabase)", needPassword: "agli utenti importati imposta una nuova password da Utenti",  offlineTitle: "Senza connessione" } },
    en: { auth: { setupToken: "Setup code", setupTokenHint: "Found in the server .env file (SETUP_TOKEN). Needed only to create the first administrator.", company: "Business name", tenant: "Company code", tenantHint: "Only if the same username exists in more than one company.", serverNote: "Data is stored on the server (encrypted connection) and shared between the company's users and devices." },
      srv: { modeServer: "server", modeLocal: "this device only", migrateHint: "To move data from the offline app: in the offline app Settings → Data & backup → Full backup (.json), then Restore here. Users keep their passwords.", importConfirm: "Restoring REPLACES this company's data on the server (entries, settings, users, photos). Continue?", imported: "Imported: {u} users, {f} photos",
        tenants: "Companies (platform owner)", tenantsHint: "Each company has separate data and users. The new administrator must change the password at first sign-in.", tName: "Company name", tAdmin: "Administrator username", tPwd: "Temporary password", tCreate: "Create company", tCreated: "Company created: code {c}", tUsers: "users", tTx: "entries", tDisable: "Suspend", tEnable: "Reactivate",
        e_setupToken: "Wrong setup code.", e_tenantRequired: "This username exists in several companies: enter the company code.", e_network: "Server unreachable: check the connection.", e_rate: "Too many attempts: try again in a few minutes.", e_tooLarge: "File too large.", e_server: "Server error: please retry.", e_auth: "Session expired: sign in again.", e_tooLong: "Text too long.", retry: "Retry", modeCloud: "online (Supabase)", needPassword: "set a new password for imported users in Users",  offlineTitle: "Offline" } },
    zh: { auth: { setupToken: "安装码", setupTokenHint: "见服务器 .env 文件（SETUP_TOKEN），仅用于创建第一个管理员。", company: "商户名称", tenant: "企业代码", tenantHint: "仅当同一用户名存在于多个企业时填写。", serverNote: "数据保存在服务器上（加密连接），企业内的用户和设备共享。" },
      srv: { modeServer: "服务器", modeLocal: "仅本设备", migrateHint: "从离线版迁移数据：在离线版 设置 → 数据与备份 → 完整备份（.json），然后在此处恢复。用户保留原密码。", importConfirm: "恢复将替换服务器上本企业的数据（记录、设置、用户、照片）。继续吗？", imported: "已导入：{u} 个用户，{f} 张照片",
        tenants: "企业（平台管理者）", tenantsHint: "每个企业的数据和用户相互独立。新管理员首次登录时须修改密码。", tName: "企业名称", tAdmin: "管理员用户名", tPwd: "临时密码", tCreate: "创建企业", tCreated: "企业已创建：代码 {c}", tUsers: "个用户", tTx: "条记录", tDisable: "停用", tEnable: "重新启用",
        e_setupToken: "安装码错误。", e_tenantRequired: "该用户名存在于多个企业，请填写企业代码。", e_network: "无法连接服务器，请检查网络。", e_rate: "尝试次数过多，请几分钟后再试。", e_tooLarge: "文件过大。", e_server: "服务器错误，请重试。", e_auth: "会话已过期，请重新登录。", e_tooLong: "文字过长。", retry: "重试", modeCloud: "在线（Supabase）", needPassword: "请在“用户”中为导入的用户设置新密码",  offlineTitle: "无网络连接" } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();
/* t() con lingua esplicita (per la ricevuta stampata in un'altra lingua) */
GA.tl = function (lang, path) { const prev = GA.i18n.lang; GA.i18n.lang = lang; const v = GA.i18n.t(path); GA.i18n.lang = prev; return v; };

/* ---- IMPORTA ORDINI AMAZON ---- */
(function () {
  const add = {
    it: { amz: {
      import: "Importa ordini Amazon", title: "Importa ordini Amazon", reading: "Sto leggendo il resoconto…",
      orders: "Ordini", items: "Articoli", total: "Totale", vat: "IVA", net: "Imponibile", byCat: "Per categoria",
      account: "Conto su cui registrare", selNew: "Solo i nuovi", selNone: "Nessuno",
      nSel: "{n} da importare", dup: "Già presente", fresh: "Nuovo",
      cancelled: "Annullato", returned: "Reso", pending: "In sospeso",
      enrich: "Aggiorna il movimento già in banca (descrizione, IVA, categoria)",
      enrichHint: "movimento del {d}: {desc}",
      confirm: "Importa i selezionati", saved: "Registrati {n} ordini",
      enriched: "aggiornati {n} già in banca", empty: "Nessun ordine trovato nel file",
      notAmazon: "Questo file non sembra un resoconto ordini Amazon Business.",
      already: "Alcuni ordini risultano già importati e sono deselezionati.",
      paidOn: "pagato il {d}", noCat: "Senza categoria"
    } },
    en: { amz: {
      import: "Import Amazon orders", title: "Import Amazon orders", reading: "Reading the order report…",
      orders: "Orders", items: "Items", total: "Total", vat: "VAT", net: "Net amount", byCat: "By category",
      account: "Account to post to", selNew: "New only", selNone: "None",
      nSel: "{n} to import", dup: "Already present", fresh: "New",
      cancelled: "Cancelled", returned: "Returned", pending: "Pending",
      enrich: "Update the existing bank movement (description, VAT, category)",
      enrichHint: "movement on {d}: {desc}",
      confirm: "Import selected", saved: "Recorded {n} orders",
      enriched: "updated {n} already in the ledger", empty: "No orders found in the file",
      notAmazon: "This file does not look like an Amazon Business order report.",
      already: "Some orders were already imported and are unchecked.",
      paidOn: "paid {d}", noCat: "No category"
    } },
    zh: { amz: {
      import: "导入亚马逊订单", title: "导入亚马逊订单", reading: "正在读取订单报告…",
      orders: "订单", items: "商品", total: "合计", vat: "增值税", net: "未税金额", byCat: "按类别",
      account: "入账账户", selNew: "仅新记录", selNone: "全不选",
      nSel: "将导入 {n} 笔", dup: "已存在", fresh: "新记录",
      cancelled: "已取消", returned: "已退货", pending: "待处理",
      enrich: "更新已有银行流水（描述、增值税、类别）",
      enrichHint: "{d} 的流水：{desc}",
      confirm: "导入所选", saved: "已登记 {n} 笔订单",
      enriched: "已更新 {n} 笔已有记录", empty: "文件中未找到订单",
      notAmazon: "此文件不像亚马逊企业购订单报告。",
      already: "部分订单已导入，已取消勾选。",
      paidOn: "付款于 {d}", noCat: "无类别"
    } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();

/* ---- Spostamento import da Contanti a Banca ---- */
(function () {
  const add = {
    it: { imp: { movedToBank: "Spostati {n} movimenti importati da Contanti a Banca ({v})", otherAccountCreated: "Aggiunto il conto Altro incasso", otherAccountRenamed: "Il conto Non riscosso è ora Altro incasso", movedUnpaidToOther: "Spostati {n} «Altro incasso» da Contanti ({v})" } },
    en: { imp: { movedToBank: "Moved {n} imported transactions from Cash to Bank ({v})", otherAccountCreated: "Added the Other takings account", otherAccountRenamed: "The Not collected account is now Other takings", movedUnpaidToOther: "Moved {n} Other takings off Cash ({v})" } },
    zh: { imp: { movedToBank: "已将 {n} 笔导入记录从现金转到银行（{v}）", otherAccountCreated: "已添加“其他收入”账户", otherAccountRenamed: "“未收款”账户已更名为“其他收入”", movedUnpaidToOther: "已将 {n} 笔其他收入从现金转出（{v}）" } },
  };
  const merge = (a, b) => { Object.keys(b).forEach((k) => { if (b[k] && typeof b[k] === "object") { a[k] = a[k] || {}; merge(a[k], b[k]); } else a[k] = b[k]; }); };
  Object.keys(add).forEach((l) => merge(GA.dict[l], add[l]));
})();
