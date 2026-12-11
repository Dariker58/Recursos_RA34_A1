const indexNOK = require("./indexNOK.js");

test("comprobacion 0", () =>{
    const resultat = indexNOK.CalculaTipo(1000, 1000);
    expect(resultat).toBe(0);
});

test("comprobacion 1", () =>{
    const resultat = indexNOK.CalculaTipo(1000, 750);
    expect(resultat).toBe(1);
});

test("comprobacion 2", () =>{
    const resultat = indexNOK.CalculaTipo(400, 200);
    expect(resultat).toBe(2);
});

test("comprobacion 3", () =>{
    const resultat = indexNOK.CalculaTipo(400, 100);
    expect(resultat).toBe(3);
});

test("comprobacion 4", () =>{
    const resultat = indexNOK.CalculaTipo(1000, 250);
    expect(resultat).toBe(4);
});

test("comprobacion 5", () =>{
    const resultat = indexNOK.CalculaTipo(1000, 0);
    expect(resultat).toBe(5);
});

test("comprobacion de resultado NaN", () =>{
    const resultat = indexNOK.CalculaTipo(1000, 1000);
    expect(resultat).toBe(0);
});


/*
Los primeros 6 test comprueban que todos los posibles resultados son alcanzables
mientras que el último comprueba que pasaría en caso de que el resultado no sea un número (al dividir entre 0)

Esta combinacion de tests cubre todas las posibilidades resultantes de calcular el tipo
*/ 