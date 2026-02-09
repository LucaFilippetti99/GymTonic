# GymTonic – Get toned up with fun

Progetto del corso di **Human Computer Interaction** del Politecnico di Torino, a.a. 2023/24, realizzato dal team “Allegri Compagni”.  
Obiettivo: supportare studenti e principianti della palestra nei primi mesi di allenamento, aiutandoli a imparare una tecnica corretta ed evitare infortuni tramite contenuti multimediali interattivi e quiz formativi.[file:1]

---

## Descrizione del progetto

GymTonic è un’app mobile pensata per utenti con meno di 6 mesi di esperienza in palestra.[file:1]  
L’app fornisce:
- Modello 3D interattivo del corpo umano per esplorare i gruppi muscolari e gli esercizi associati.[file:1]
- Scheda “Daily Training” per organizzare gli esercizi della singola sessione.[file:1]
- Sezione “Quiz” per verificare e consolidare le conoscenze, con livelli sbloccabili.[file:1]

Il focus è sul tema *education and learning*: rendere l’apprendimento della corretta esecuzione degli esercizi più immediato, sicuro e motivante.[file:1]

---

## Funzionalità principali

- Visualizzazione esercizi per muscolo  
  - Selezione dei muscoli tramite modello 3D o liste testuali.  
  - Accesso a schede esercizio con video dimostrativi, istruzioni e suggerimenti tecnici.[file:1]

- Daily Training  
  - Aggiunta/rimozione esercizi dal piano giornaliero.  
  - Sostituzione rapida con alternative sullo stesso gruppo muscolare.  
  - Spunta degli esercizi completati e reset dell’allenamento.[file:1]

- Quiz e livelli  
  - Quiz tematici (es. “chest”, “back”) sbloccati in base agli esercizi svolti.  
  - Feedback dettagliato con domande corrette/errate e possibilità di ripetere il quiz.  
  - Sistema di livelli per certificare il progresso dell’utente.[file:1]

---

## Stack tecnologico

- **Client**
  - React
  - React-three-fiber + three.js per il modello 3D
  - Material UI per i componenti dell’interfaccia grafica[file:1]

- **Server**
  - Node.js (API REST)
  - SQLite3 come database leggero embedded[file:1]

---

## Architettura del repository

- `client/` – Applicazione React (interfaccia, modello 3D, flussi Daily Training e Quiz).  
- `server/` – API Node.js, accesso al database SQLite, gestione esercizi e quiz.  
- `Final-Report-GymTonic.pdf` – Relazione completa di progetto, dal needfinding ai test di usabilità.[file:1]

---

## Processo di design
Il progetto segue il classico workflow HCI:

- **Needfinding**: 4 utenti principianti, 1 lead user e 1 personal trainer intervistati (18–30 anni).
- **Synthesis**: individuazione di tre bisogni profondi (tecnica corretta, pianificazione del piano, necessità di sentirsi premiati).
- **Prototipazione**:
  - Storyboard e due paper prototype (smartphone e smartwatch).
  - Heuristic evaluation con Nielsen e selezione del prototipo smartphone.
  - Medium-fidelity in Figma, quindi high-fidelity interattivo in React.
- **Usability testing**: 4 partecipanti, 10 task, metriche su tempo, successo, errori e SUS (punteggi tutti ≥ 87.5).

Per i dettagli completi fare riferimento a Final-Report-GymTonic.pdf nella root del progetto.

