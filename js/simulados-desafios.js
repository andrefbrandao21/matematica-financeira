// Banco de questões — Desafios (nível difícil): juros compostos e sistemas de amortização.
// Mesmo formato dos outros bancos, mas com questões "de trás para frente" e em várias etapas:
// o dado de saída de uma fórmula vira o dado de entrada, e a incógnita precisa ser isolada.
// "dicas" são reveladas uma de cada vez, antes da resposta/resolução completa.
var QUESTOES_DESAFIOS = [

  // --- Fechadas: juros compostos ---
  { enunciado: "Uma aplicação rende 101,22% ao ano, em juros compostos. A taxa <strong>mensal equivalente</strong> é de aproximadamente:<br>" +
      "(A) 8,44% a.m. &nbsp; (B) 6,00% a.m. &nbsp; (C) 5,00% a.m. &nbsp; (D) 10,12% a.m. &nbsp; (E) 7,15% a.m.",
    dicas: [
      "Aqui o caminho é o inverso da taxa efetiva: você conhece a taxa anual e quer a mensal.",
      "Parta de (1 + i)¹² = 2,0122 — a incógnita está na base, com o expoente conhecido. Isso pede raiz.",
      "i = (2,0122)^(1/12) − 1."
    ],
    resposta: "(B) 6,00% a.m.",
    resolucao: "(1 + i)¹² = 1 + 1,0122 = 2,0122 ⇒ i = 2,0122^(1/12) − 1 ≈ 0,06 = 6% a.m. (A) divide a taxa anual por 12, o que só valeria no regime simples." },

  { enunciado: "Qual a taxa <strong>trimestral</strong> equivalente a 2% a.m., em juros compostos?<br>" +
      "(A) 6,00% a.t. &nbsp; (B) 6,12% a.t. &nbsp; (C) 2,00% a.t. &nbsp; (D) 8,24% a.t. &nbsp; (E) 0,67% a.t.",
    dicas: [
      "Um trimestre são 3 meses capitalizados um sobre o outro — não é só multiplicar por 3.",
      "i_trim = (1,02)³ − 1."
    ],
    resposta: "(B) 6,12% a.t.",
    resolucao: "(1,02)³ − 1 = 1,061208 − 1 ≈ 6,12% a.t. (A) é a taxa proporcional (2% × 3), do regime simples; (D) usa 4 meses." },

  { enunciado: "R$ 5.000 são aplicados a 2% a.m. e, no mesmo dia, R$ 4.000 são aplicados a 3% a.m., ambos em juros compostos. Em aproximadamente quantos meses os dois montantes ficam <strong>iguais</strong>?<br>" +
      "(A) 10 meses &nbsp; (B) 12,5 meses &nbsp; (C) 22,9 meses &nbsp; (D) 25 meses &nbsp; (E) Nunca, porque o primeiro capital é maior",
    dicas: [
      "Escreva os dois montantes e iguale: 5000·(1,02)ⁿ = 4000·(1,03)ⁿ.",
      "Junte as potências do mesmo lado: (1,03/1,02)ⁿ = 5000/4000 = 1,25.",
      "A incógnita está no expoente: aplique logaritmo, n = log(1,25) / log(1,03/1,02)."
    ],
    resposta: "(C) 22,9 meses",
    resolucao: "(1,03/1,02)ⁿ = 1,25 ⇒ n = log 1,25 / log(1,0098) ≈ 22,9 meses. (E) é falso: o capital menor cresce a uma taxa maior e, cedo ou tarde, alcança o outro." },

  // --- Fechadas: SAC ---
  { enunciado: "Em um financiamento pelo <strong>SAC</strong>, em 30 prestações mensais a 1% a.m., a <strong>primeira prestação</strong> foi de R$ 1.300. O <strong>valor financiado</strong> foi de:<br>" +
      "(A) R$ 39.000,00 &nbsp; (B) R$ 130.000,00 &nbsp; (C) R$ 30.000,00 &nbsp; (D) R$ 38.613,86 &nbsp; (E) R$ 13.000,00",
    dicas: [
      "Escreva a 1ª prestação em função do valor financiado: P₁ = SD₀/n + SD₀·i.",
      "Coloque SD₀ em evidência: P₁ = SD₀·(1/30 + 0,01) — e isole SD₀."
    ],
    resposta: "(C) R$ 30.000,00",
    resolucao: "1300 = SD₀·(1/30 + 0,01) = SD₀ × 0,04333 ⇒ SD₀ = 30.000. (A) trata todas as prestações como iguais a 1.300; (B) supõe que a prestação seja só juros (1300/0,01)." },

  { enunciado: "Um financiamento de R$ 24.000 será pago pelo <strong>SAC</strong>, em 24 prestações mensais, a 2% a.m. Qual é a <strong>primeira prestação</strong> com valor <strong>abaixo de R$ 1.200</strong>?<br>" +
      "(A) A 14ª &nbsp; (B) A 15ª &nbsp; (C) A 16ª &nbsp; (D) A 17ª &nbsp; (E) A 24ª",
    dicas: [
      "Escreva a prestação k em função de k: P_k = A + SD_(k−1)·i, com SD_(k−1) = SD₀ − (k−1)·A.",
      "Com A = 1.000: P_k = 1000 + [24000 − 1000(k−1)]·0,02 = 1480 − 20(k−1). Resolva a desigualdade P_k < 1200."
    ],
    resposta: "(C) A 16ª",
    resolucao: "P_k = 1480 − 20(k − 1) < 1200 ⇒ k − 1 > 14 ⇒ k > 15. A 15ª vale exatamente 1480 − 280 = 1.200 (não está abaixo); a 16ª vale 1.180." },

  // --- Fechadas: Price ---
  { enunciado: "Uma pessoa pode pagar no máximo R$ 800 por mês. Pela <strong>Tabela Price</strong>, a 1,5% a.m., em 18 prestações, qual o <strong>maior valor</strong> que ela pode financiar hoje?<br>" +
      "(A) R$ 14.400,00 &nbsp; (B) R$ 11.014,73 &nbsp; (C) R$ 12.538,05 &nbsp; (D) R$ 53.333,33 &nbsp; (E) R$ 14.184,00",
    dicas: [
      "O valor financiado é o valor presente de todas as prestações — é exatamente a condição usada para deduzir a fórmula do Price.",
      "SD₀ = P·[1 − (1+i)^(−n)] / i, com P = 800, i = 0,015 e n = 18."
    ],
    resposta: "(C) R$ 12.538,05",
    resolucao: "SD₀ = 800·[1 − (1,015)^(−18)] / 0,015 ≈ 12.538,05. (A) ignora os juros (800 × 18); (B) desconta os 14.400 inteiros como se fossem pagos no último mês; (D) é 800/0,015." },

  { enunciado: "Em um financiamento pela <strong>Tabela Price</strong>, a amortização de uma parcela foi de R$ 1.200,00 e a da parcela seguinte foi de R$ 1.218,00. A <strong>taxa mensal</strong> do financiamento é de:<br>" +
      "(A) 1,0% a.m. &nbsp; (B) 1,2% a.m. &nbsp; (C) 1,5% a.m. &nbsp; (D) 1,8% a.m. &nbsp; (E) Não dá para saber sem o valor financiado",
    dicas: [
      "No Price, as amortizações formam uma PG — qual é a razão dessa PG?",
      "A_(k+1) = A_k·(1 + i). Então 1 + i = 1218/1200."
    ],
    resposta: "(C) 1,5% a.m.",
    resolucao: "1 + i = 1218/1200 = 1,015 ⇒ i = 1,5% a.m. (E) é falso: a razão da PG das amortizações já revela a taxa, sem precisar do valor financiado." },

  { enunciado: "Um financiamento de R$ 30.000, pela <strong>Tabela Price</strong>, a 1% a.m., em 48 prestações de R$ 790,02. Os <strong>juros da 25ª parcela</strong> são de aproximadamente:<br>" +
      "(A) R$ 300,00 &nbsp; (B) R$ 167,82 &nbsp; (C) R$ 622,20 &nbsp; (D) R$ 150,00 &nbsp; (E) R$ 490,02",
    dicas: [
      "Não precisa montar 25 linhas de tabela: use a PG das amortizações.",
      "A₁ = P − SD₀·i; A₂₅ = A₁·(1,01)²⁴; J₂₅ = P − A₂₅."
    ],
    resposta: "(B) R$ 167,82",
    resolucao: "A₁ = 790,02 − 300 = 490,02; A₂₅ = 490,02 × (1,01)²⁴ ≈ 622,20; J₂₅ = 790,02 − 622,20 ≈ 167,82. (C) é a amortização da 25ª, não os juros; (A) é o juro do 1º mês; (D) supõe que os juros caem pela metade linearmente." },

  { enunciado: "Um financiamento de R$ 20.000, pela <strong>Tabela Price</strong>, a 3% a.m., em 24 prestações de R$ 1.180,95. Qual o <strong>saldo devedor</strong> logo após o pagamento da 10ª prestação?<br>" +
      "(A) R$ 11.809,50 &nbsp; (B) R$ 13.340,10 &nbsp; (C) R$ 16.533,30 &nbsp; (D) R$ 11.666,67 &nbsp; (E) R$ 8.190,50",
    dicas: [
      "O saldo devedor em qualquer momento é o valor presente das prestações que ainda faltam.",
      "Depois da 10ª, faltam 14 prestações: SD₁₀ = 1180,95·[1 − (1,03)^(−14)] / 0,03."
    ],
    resposta: "(B) R$ 13.340,10",
    resolucao: "SD₁₀ = 1.180,95 × [1 − (1,03)^(−14)] / 0,03 ≈ 13.340,10. (C) soma as 14 prestações sem descontar os juros (14 × 1.180,95); (D) supõe amortização constante, como no SAC (20.000 × 14/24); (E) subtrai do valor financiado as 10 prestações inteiras, como se não houvesse juros; (A) é a soma dessas 10 prestações." },

  // --- Abertas: uma única pergunta, resolvida em várias etapas ---
  { enunciado: "Um capital ficou aplicado por 6 meses a 2% a.m. e, em seguida, por mais 6 meses a 3% a.m., sempre em juros compostos. Qual taxa mensal <strong>constante</strong> produziria o mesmo montante nos mesmos 12 meses?",
    dicas: [
      "O capital inicial não importa — chame-o de C. O montante da 1ª etapa vira o capital da 2ª: M = C·(1,02)⁶·(1,03)⁶.",
      "A taxa constante i precisa satisfazer C·(1+i)¹² = C·(1,02)⁶·(1,03)⁶. O C cancela.",
      "O prazo é conhecido e a incógnita está na base: raiz. i = [(1,02)⁶·(1,03)⁶]^(1/12) − 1."
    ],
    resposta: "≈ 2,4988% a.m.",
    resolucao: "(1+i)¹² = (1,02)⁶ × (1,03)⁶ ≈ 1,12616 × 1,19405 ≈ 1,34470 ⇒ i = 1,34470^(1/12) − 1 ≈ 2,4988% a.m. Repare que não é exatamente 2,5% (a média simples das taxas): a taxa equivalente composta é uma média geométrica, e fica um pouco abaixo." },

  { enunciado: "Em um financiamento pelo <strong>SAC</strong>, a 2% a.m., a 5ª prestação foi de R$ 2.580 e a 6ª foi de R$ 2.556. Qual o <strong>total de juros</strong> pagos em todo o financiamento?",
    dicas: [
      "Comece pela amortização: no SAC, de uma prestação para a seguinte os juros caem sempre A·i. Então A·0,02 = 2580 − 2556.",
      "Com A, use P₅ = A + SD₄·i para achar SD₄; some as 4 amortizações já pagas para chegar em SD₀. O número de prestações é n = SD₀/A.",
      "Os juros formam uma PA de J₁ = SD₀·i até Jₙ = A·i. Total = n(J₁ + Jₙ)/2."
    ],
    resposta: "R$ 24.600,00",
    resolucao: "0,02·A = 24 ⇒ A = 1.500. 2580 = 1500 + 0,02·SD₄ ⇒ SD₄ = 54.000; SD₀ = 54.000 + 4 × 1.500 = 60.000; n = 60.000/1.500 = 40. J₁ = 1.200 e J₄₀ = 1.500 × 0,02 = 30; total = 40 × (1.200 + 30)/2 = 24.600." },

  { enunciado: "Um financiamento de R$ 60.000 é feito pela <strong>Tabela Price</strong>, a 1,5% a.m., em 60 prestações mensais. Qual a <strong>amortização</strong> contida na 25ª prestação?",
    dicas: [
      "Primeiro a prestação: P = SD₀·i(1+i)ⁿ / [(1+i)ⁿ − 1].",
      "As amortizações do Price formam uma PG de razão (1+i). A primeira é A₁ = P − SD₀·i.",
      "A₂₅ = A₁·(1,015)²⁴. (Outro caminho: o saldo após a 24ª é o valor presente das 36 prestações restantes; J₂₅ = SD₂₄·i e A₂₅ = P − J₂₅.)"
    ],
    resposta: "≈ R$ 891,45",
    resolucao: "P = 60000 × 0,015(1,015)⁶⁰ / [(1,015)⁶⁰ − 1] ≈ 1.523,61. A₁ = 1.523,61 − 900 = 623,61; A₂₅ = 623,61 × (1,015)²⁴ ≈ 891,45. Conferência: SD₂₄ = 1.523,61 × [1 − (1,015)^(−36)]/0,015 ≈ 42.144,10; J₂₅ = 632,16; A₂₅ = 1.523,61 − 632,16 = 891,45." },

  { enunciado: "Um financiamento de R$ 36.000, a 2% a.m., em 36 meses, pode ser feito pelo SAC ou pela Tabela Price. A partir de qual parcela a prestação do <strong>SAC</strong> passa a ser <strong>menor</strong> que a do Price?",
    dicas: [
      "Calcule a prestação do Price, que é a mesma em todos os meses.",
      "Escreva a prestação k do SAC em função de k: com A = 1.000, P_k = 1000 + [36000 − 1000(k−1)]·0,02 = 1720 − 20(k−1).",
      "Resolva a desigualdade P_k(SAC) < P(Price) e arredonde k para o próximo inteiro."
    ],
    resposta: "A partir da 17ª parcela",
    resolucao: "Price: P = 36000 × 0,02(1,02)³⁶ / [(1,02)³⁶ − 1] ≈ 1.412,38. SAC: P_k = 1720 − 20(k − 1). 1720 − 20(k − 1) < 1412,38 ⇒ k − 1 > 15,38 ⇒ k = 17. Conferência: a 16ª do SAC vale 1.420 (ainda maior) e a 17ª vale 1.400 (já menor)." },

  { enunciado: "Um financiamento de R$ 15.000 é feito pela <strong>Tabela Price</strong>, a 2% a.m., em 12 prestações mensais. Quanto do total pago nas <strong>6 primeiras prestações</strong> foi de <strong>juros</strong>?",
    dicas: [
      "O que foi pago nas 6 primeiras é 6·P; parte disso amortizou a dívida e o resto foi juros.",
      "O quanto foi amortizado é a queda do saldo devedor: SD₀ − SD₆. E SD₆ é o valor presente das 6 prestações que faltam.",
      "Juros nas 6 primeiras = 6·P − (SD₀ − SD₆)."
    ],
    resposta: "≈ R$ 1.455,35",
    resolucao: "P = 15000 × 0,02(1,02)¹² / [(1,02)¹² − 1] ≈ 1.418,39. SD₆ = 1.418,39 × [1 − (1,02)^(−6)]/0,02 ≈ 7.945,01. Amortizado = 15.000 − 7.945,01 = 7.054,99. Juros = 6 × 1.418,39 − 7.054,99 ≈ 1.455,35 (pela tabela, somando mês a mês, dá ≈ 1.455,41 — a diferença é arredondamento). Repare: mais da metade dos juros de todo o contrato sai nas primeiras parcelas." },

  // --- Fechadas (lote 2) ---
  { enunciado: "Um fundo divulga rentabilidade efetiva de 42,58% ao ano, em juros compostos. A taxa <strong>mensal equivalente</strong> é de aproximadamente:<br>" +
      "(A) 3,55% a.m. &nbsp; (B) 2,50% a.m. &nbsp; (C) 4,26% a.m. &nbsp; (D) 3,00% a.m. &nbsp; (E) 1,50% a.m.",
    dicas: [
      "Você conhece a taxa anual e quer a mensal: (1 + i)¹² = 1,4258.",
      "A incógnita está na base e o expoente é conhecido: raiz. i = (1,4258)^(1/12) − 1."
    ],
    resposta: "(D) 3,00% a.m.",
    resolucao: "(1 + i)¹² = 1,4258 ⇒ i = 1,4258^(1/12) − 1 ≈ 0,0300 = 3% a.m. (A) divide 42,58% por 12, o que só valeria no regime simples." },

  { enunciado: "Um capital aplicado a 1,8% a.m., em juros compostos, <strong>quadruplica</strong> de valor em aproximadamente:<br>" +
      "(A) 38,9 meses &nbsp; (B) 77,7 meses &nbsp; (C) 166,7 meses &nbsp; (D) 222,2 meses &nbsp; (E) 72,0 meses",
    dicas: [
      "Quadruplicar significa M = 4C. O C cancela: (1,018)ⁿ = 4.",
      "A incógnita está no expoente: logaritmo. n = log 4 / log 1,018."
    ],
    resposta: "(B) 77,7 meses",
    resolucao: "(1,018)ⁿ = 4 ⇒ n = log 4 / log 1,018 ≈ 0,60206 / 0,0077478 ≈ 77,7 meses. (A) é o tempo para dobrar; (C) usa juros simples (juros de 3C = 3/0,018); (D) divide 4 por 0,018." },

  { enunciado: "Um financiamento de R$ 40.000, pelo <strong>SAC</strong>, a 2% a.m., gerou R$ 12.400 de <strong>juros no total</strong>. Em quantas prestações mensais ele foi pago?<br>" +
      "(A) 31 &nbsp; (B) 40 &nbsp; (C) 30 &nbsp; (D) 15 &nbsp; (E) 62",
    dicas: [
      "No SAC os juros formam uma PA de J₁ = SD₀·i até Jₙ = A·i, com A = SD₀/n.",
      "Total = n·(SD₀·i + SD₀·i/n)/2 = SD₀·i·(n + 1)/2. Com os dados: 800·(n + 1)/2 = 12.400."
    ],
    resposta: "(C) 30",
    resolucao: "Total = SD₀·i·(n + 1)/2 = 40.000 × 0,02 × (n + 1)/2 = 400(n + 1) = 12.400 ⇒ n + 1 = 31 ⇒ n = 30. Conferência: A = 1.333,33; J₃₀ = 26,67; 30 × (800 + 26,67)/2 = 12.400. (A) esquece de subtrair 1; (E) esquece de dividir por 2." },

  { enunciado: "Uma pessoa deve R$ 20.000, a 2% a.m., e só consegue pagar R$ 1.000 por mês. Pela <strong>Tabela Price</strong>, quantas prestações serão necessárias para quitar a dívida?<br>" +
      "(A) 20 &nbsp; (B) 50 &nbsp; (C) 24 &nbsp; (D) 26 (25 cheias e uma última menor) &nbsp; (E) Nunca, pois os juros superam a prestação",
    dicas: [
      "A dívida é o valor presente das n prestações: 20000 = 1000·[1 − (1,02)^(−n)]/0,02.",
      "Isole a potência: 1 − (1,02)^(−n) = 0,4 ⇒ (1,02)^(−n) = 0,6.",
      "A incógnita está no expoente: −n·log 1,02 = log 0,6."
    ],
    resposta: "(D) 26 (25 cheias e uma última menor)",
    resolucao: "(1,02)^(−n) = 1 − 20000 × 0,02/1000 = 0,6 ⇒ n = −log 0,6 / log 1,02 ≈ 25,8. Como não existe 0,8 de prestação, são 25 prestações de R$ 1.000 e uma 26ª menor. (A) ignora os juros; (E) seria verdade só se a prestação fosse menor que os juros do 1º mês (400), o que não ocorre." },

  // --- Abertas (lote 2): uma única pergunta, resolvida em várias etapas ---
  { enunciado: "Quanto uma pessoa precisa aplicar <strong>hoje</strong>, a 2% a.m. em juros compostos, para conseguir resgatar R$ 5.000 daqui a 6 meses e mais R$ 8.000 daqui a 12 meses (zerando a aplicação)?",
    dicas: [
      "Cada resgate tem o seu próprio valor presente; o valor a aplicar é a soma deles.",
      "VP₁ = 5000/(1,02)⁶ e VP₂ = 8000/(1,02)¹².",
      "Cuidado: descontar os R$ 13.000 inteiros por 12 meses subestima o valor, porque os R$ 5.000 saem antes."
    ],
    resposta: "≈ R$ 10.747,80",
    resolucao: "VP₁ = 5000/1,12616 ≈ 4.439,86; VP₂ = 8000/1,26824 ≈ 6.307,95. Total ≈ 10.747,80. Conferência: 10.747,80 × (1,02)⁶ ≈ 12.103,77; resgatando 5.000 sobram 7.103,77, que em mais 6 meses viram ≈ 8.000." },

  { enunciado: "Uma aplicação começou com R$ 8.000, a 1,5% a.m. em juros compostos. Após 6 meses, o investidor <strong>depositou</strong> mais R$ 3.000 na mesma aplicação. Qual o saldo ao fim de 12 meses, contados desde o início?",
    dicas: [
      "Trate em etapas: primeiro o montante dos 8.000 em 6 meses.",
      "Some o depósito: esse total vira o capital da 2ª etapa, que rende por mais 6 meses.",
      "Atalho equivalente: 8000·(1,015)¹² + 3000·(1,015)⁶ — cada valor rende pelo tempo em que ficou aplicado."
    ],
    resposta: "≈ R$ 12.845,28",
    resolucao: "M₆ = 8000 × (1,015)⁶ ≈ 8.747,55; com o depósito: 11.747,55. Após mais 6 meses: 11.747,55 × (1,015)⁶ ≈ 12.845,28. Errar dando 12 meses de rendimento aos 3.000 resulta em ≈ 13.151,80." },

  { enunciado: "Em um financiamento de R$ 45.000, pelo <strong>SAC</strong>, em 36 prestações mensais a 1,5% a.m., quanto foi pago de <strong>juros</strong> nas <strong>12 primeiras prestações</strong>?",
    dicas: [
      "A = 45000/36 = 1.250. Os juros formam uma PA decrescente; aqui você só quer os 12 primeiros termos.",
      "J₁ = 45000 × 0,015. Para J₁₂, use o saldo depois de 11 amortizações: SD₁₁ = 45000 − 11·1250.",
      "Soma dos 12 primeiros termos: 12·(J₁ + J₁₂)/2."
    ],
    resposta: "R$ 6.862,50",
    resolucao: "J₁ = 675; SD₁₁ = 45.000 − 13.750 = 31.250 ⇒ J₁₂ = 468,75. Soma = 12 × (675 + 468,75)/2 = 6.862,50. Repare que isso é mais da metade de todos os juros do contrato (36 × (675 + 18,75)/2 = 12.487,50)." },

  { enunciado: "Um financiamento de R$ 25.000 é feito pela <strong>Tabela Price</strong>, a 2,5% a.m., em 48 prestações mensais. A partir de qual parcela a <strong>amortização</strong> passa a ser <strong>maior que os juros</strong>?",
    dicas: [
      "Calcule a prestação P. A amortização supera os juros quando A_k > P/2.",
      "As amortizações formam uma PG: A_k = A₁·(1,025)^(k−1), com A₁ = P − 25000 × 0,025.",
      "Resolva A₁·(1,025)^(k−1) > P/2 com logaritmo e arredonde k para cima. Confira a parcela anterior."
    ],
    resposta: "A partir da 21ª parcela",
    resolucao: "P = 25000 × 0,025(1,025)⁴⁸ / [(1,025)⁴⁸ − 1] ≈ 900,15; A₁ = 900,15 − 625 = 275,15. (1,025)^(k−1) > 450,07/275,15 ≈ 1,6357 ⇒ k − 1 > log 1,6357 / log 1,025 ≈ 19,93 ⇒ k = 21. Conferência: na 20ª, A ≈ 439,87 < J ≈ 460,28; na 21ª, A ≈ 450,87 > J ≈ 449,28." },

  { enunciado: "Um financiamento de R$ 40.000, a 2% a.m., em 24 meses, pode ser feito pelo SAC ou pela Tabela Price. Quanto se paga de <strong>juros a mais</strong> escolhendo o Price?",
    dicas: [
      "Price: calcule P; os juros totais são 24·P − 40.000.",
      "SAC: A = 40000/24; os juros vão de J₁ = 800 até J₂₄ = A·0,02, em PA.",
      "A resposta é a diferença entre os dois totais."
    ],
    resposta: "≈ R$ 756,16",
    resolucao: "Price: P = 40000 × 0,02(1,02)²⁴ / [(1,02)²⁴ − 1] ≈ 2.114,84; juros = 24 × 2.114,84 − 40.000 = 10.756,16. SAC: A = 1.666,67; J₂₄ = 33,33; juros = 24 × (800 + 33,33)/2 = 10.000,00. Diferença ≈ 756,16. O Price cobra mais porque amortiza menos no início, então o saldo devedor (sobre o qual incidem os juros) demora mais a cair." }
];
