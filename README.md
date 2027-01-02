# 🎮 Moje Hry

Jednoduché webové minihry pro děti – bez reklam, mikrotransakcí a zbytečného stahování.

👉 **Otevřít hry:** [https://kdyrja.github.io/minigames/](https://kdyrja.github.io/minigames/)

---

## ⚙️ Rodičovské nastavení

V pravém horním rohu hlavní stránky je ikona ozubeného kola (⚙️). Nastavení je chráněno náhodným jednoduchým příkladem, aby ho děti náhodou nepřenastavily.

* **Zamykání her:** můžete libovolnou hru odškrtnout – v menu se zamkne a nepůjde spustit.
* **Časovač hraní:** nastavíte limit (10 až 60 minut). Po vypršení času se přes menu i rozehranou hru zobrazí obrazovka *„Čas hraní skončil“* s možností pro rodiče přidat +15 minut nebo časovač vypnout.

Všechna nastavení se ukládají **pouze lokálně v prohlížeči zařízení** (`localStorage`). Nic se nikam neodesílá.

---

## 📶 Offline režim (cache)

Hry fungují i bez připojení k internetu:

1. **První načtení** proveďte s připojením k internetu – prohlížeč (Service Worker) si automaticky uloží všechny hry, ikonu i nastavení do mezipaměti zařízení. *(U 3D her jako Farma nebo Vlak je dobré je poprvé na chvíli spustit na Wi‑Fi, aby se do paměti uložily i případné externí 3D knihovny.)*
2. **Další spuštění** už fungují okamžitě i offline (třeba v autě nebo v režimu letadlo).
3. **Aktualizace:** když je zařízení online, aplikace si vždy zkusí stáhnout nejnovější verzi souborů z internetu a cache si sama obnoví. Když internet není, použije uloženou verzi.

---

## 📱 Jak přidat hry na plochu (jako aplikaci)

### iPad (přes Safari)
1. Otevři v **Safari** adresu [https://kdyrja.github.io/minigames/](https://kdyrja.github.io/minigames/) *(nepoužívej Chrome, jen Safari umí plnohodnotný režim bez lišt)*.
2. Vpravo nahoře klepni na ikonu **Sdílet** (čtvereček se šipkou nahoru).
3. Sjeď níž a zvol **Přidat na plochu**.
4. Název **Moje Hry** se už vyplní sám, klepni vpravo nahoře na **Přidat**.

Na ploše ti přibude ikona a po spuštění se to chová jako klasická aplikace.

### Android (přes Chrome)
1. Otevři v **Chromu** adresu [https://kdyrja.github.io/minigames/](https://kdyrja.github.io/minigames/).
2. Vpravo nahoře klepni na **tři tečky**.
3. Vyber **Přidat na plochu** *(u novějších verzí případně **Nainstalovat aplikaci** nebo **Vytvořit zástupce**)*.
4. Potvrď název a dej **Přidat**.

---

## ✉️ Kontakt

V případě problémů nebo nápadů na vylepšení mě můžete kontaktovat na e-mailu: **kdyr@seznam.cz**
