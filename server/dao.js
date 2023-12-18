
'use strict';



/* Data Access Object (DAO) module  */

const sqlite = require('sqlite3');
const dayjs = require('dayjs');
const crypto = require('crypto');


// open the database
const db = new sqlite.Database('gymTonic.sqlite', (err) => {
  if (err) throw err;
  //console.log("apre il db")
});

/*

exports.getAllAnimals = () => {
  return new Promise((resolve, reject) => {
    //console.log("entra in getAllAnimals nel dao");
    const sql = 'SELECT * FROM animali';
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err);
      }
      else {

        const animali = rows.map(row => new Animal(row.id, row.nome, row.nutrizione, row.zampe, row.vola, row.classe, row.domestico, row.corna, row.piume, row.predatore, row.allevamentoAlimentare, row.acquatico, row.fattoria, row.siArrampica, row.dimensioni, row.pericoloso, row.ali));
        //console.log("dao"+animali.JSON());
        resolve(animali);
      }
    });
  });
}

exports.getSecretAnimal = (numSegreto) => {
  return new Promise((resolve, reject) => {
    //console.log("num segreto in dao.js in getSecretAnimal "+numSegreto);
    const sql = 'SELECT * FROM animali WHERE id = ?';
    db.get(sql, [numSegreto], (err, row) => {
      if (err) {
        reject(err);
      } else {
        //console.log("entro nell'else di getSecretAnimal in dao.js");
        const secretAnimal = new Animal(row.id, row.nome, row.nutrizione, row.zampe, row.vola, row.classe, row.domestico, row.corna, row.piume, row.predatore, row.allevamentoAlimentare, row.acquatico, row.fattoria, row.siArrampica, row.dimensioni, row.pericoloso, row.ali)


        //console.log("sono in getsecretanimal in dao.js "+secretAnimal.nutrizione);
        resolve(secretAnimal);
      }



    });
  });

}

exports.creaNuovaPartita = (animale, idPartita, numSegreto) => {
  //console.log("almeno entro in creanuova partita in dao.js")
  return new Promise((resolve, reject) => {
    //console.log("in crea nuova partita in dao.js: animale.nutrizione "+animale.nutrizione+" id partita "+idPartita);
    const sql = 'INSERT INTO partita_tmp (idPartita, numSegreto, dieta, zampe, vola, classe, domestico, corna, piume, predatore, allevamentoAlimentare, acquatico, fattoria, siArrampica, dimensioni, pericoloso, ali) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)';
    db.run(sql,
      [idPartita, numSegreto, animale.nutrizione, animale.zampe, animale.vola,
        animale.classe, animale.domestico, animale.corna, animale.piume,
        animale.predatore, animale.allevamentoAlimentare, animale.acquatico,
        animale.fattoria, animale.siArrampica, animale.dimensioni, animale.pericoloso, animale.ali], (err) => {
          if (err) {
            reject(err);
          }
          else {
            //console.log("quando creo la partita il num segreto è "+numSegreto);
            resolve();
          }
        });
  });
}

exports.check = (idPartita, parametro, categoria) => {
  return new Promise((resolve, reject) => {


    const sql1 = 'SELECT * FROM partita_tmp WHERE idPartita = ?';
    db.get(sql1, [idPartita], (err, row) => {
      if (err) {
        reject(err);
      } else {

        const secretAnimal = new Animal(row.numSegreto, "", row.dieta, row.zampe, row.vola, row.classe, row.domestico, row.corna, row.piume, row.predatore, row.allevamentoAlimentare, row.acquatico, row.fattoria, row.siArrampica, row.dimensioni, row.pericoloso, row.ali)
        //console.log("sono nell'else della get in dao, qui secretAnimal.nutrizione= " + secretAnimal.nutrizione);
        console.log(secretAnimal[categoria]);
        console.log(parametro);
        if (secretAnimal[categoria] == parametro){
          console.log("true");
          resolve(true);
        }
          
        else{
          console.log("false");
          resolve(false);
        }
          



      }
    })
  });



}

exports.checkFinale = (idPartita, numGuess) => {
  return new Promise((resolve, reject) => {

    //console.log("sono in dao con id partita : "+idPartita+ " e nuGuess= "+numGuess);
    const sql1 = 'SELECT * FROM partita_tmp WHERE idPartita = ?';
    db.get(sql1, [idPartita], (err, row) => {
      if (err) {
        reject(err);
      } else {
        //console.log("in dao nel check finale row.numSegreto "+row.numSegreto);
        if (parseInt(row.numSegreto) === parseInt(numGuess))
          resolve(true)
        else
          resolve(false);
      }
    })
  });

}

exports.cancellaPartita = (idPartita) => {
  return new Promise((resolve, reject) => {
    console.log(idPartita);
    const sql = 'DELETE FROM partita_tmp WHERE idPartita = ? ';
    db.run(sql, [idPartita], err => {
      if (err) {
        reject(err);
      }
      else {

        resolve();
      }
    });
  });
}

exports.getNumeroSegreto = (idPartita) => {

  return new Promise((resolve, reject) => {

    const sql1 = 'SELECT * FROM partita_tmp WHERE idPartita = ?';
    db.get(sql1, [idPartita], (err, row) => {
      if (err) {
        reject(err);
      } else {
          resolve(row.numSegreto)
      }
    })
  });

}
exports.getNomeSegreto = (numSegreto) => {
  return new Promise((resolve, reject) => {

    const sql1 = 'SELECT * FROM animali WHERE id = ?';
    db.get(sql1, [numSegreto], (err, row) => {
      if (err) {
        reject(err);
      } else {
          resolve(row.nome)
      }
    })
  });
}

exports.salvaPartita = (idPartita, userId, numSegreto, nomeSegreto, difficolta, punteggio) => {
  return new Promise((resolve, reject) => {
    //console.log("punteggio in dao "+punteggio);
    //console.log("difficolta in dao "+difficolta);
    const p = parseInt(punteggio);
    const date = dayjs().format('YYYY-MM-DD');
    const sql = 'INSERT INTO partite (idPartita, idUser, oggettoSegreto, nomeSegreto, difficolta, punteggio, data) VALUES (?,?,?,?,?,?, ?)';
    db.run(sql, [idPartita, userId, numSegreto, nomeSegreto, difficolta, p, date], (err) => {
      if (err) {
        reject(err);
      }
      else {
        //console.log("tutto ok in dao");
        resolve();
      }
    })
  })
}

exports.aggiornaPunteggio = (userId, punteggio) => {
  return new Promise((resolve, reject) => {
    //console.log("punteggio in dao "+punteggio);
    const sql = 'UPDATE users SET punteggio = punteggio + ? WHERE id = ?';    
    db.run(sql, [punteggio, userId], (err) => {
      if (err) {
        reject(err);
      }
      else {
        resolve();
      }
    })
  })

}

exports.getPartite = (userId) => {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM partite WHERE idUser = ?';
    db.all(sql, [userId], (err, rows) => {
      if (err) {
        reject(err);
      }
      else {

        const partite = rows.map(row => new RecordPartita(row.idPartita, row.idUser, row.oggettoSegreto, row.nomeSegreto, row.difficolta, row.punteggio, row.data));
        //console.log("sono in dao"+partite);
        resolve(partite);
      }
    });
    
  })
}

*/