// Banco de questões — Sistemas de Amortização (SAC e Price).
// Mesmo estilo dos outros bancos (fechadas A-E + abertas a/b/c), com
// enunciados e números próprios. "dicas" são reveladas uma de cada vez,
// antes da resposta/resolução completa.
var QUESTOES_AMORTIZACAO = [

  // --- Fechadas: SAC, primeira prestação ---
  { enunciado: "Um financiamento de R$ 15.000 será pago pelo <strong>SAC</strong>, em 10 prestações mensais, à taxa de 2% a.m. O valor da <strong>primeira prestação</strong> é de:<br>" +
      "(A) R$ 300,00 &nbsp; (B) R$ 1.500,00 &nbsp; (C) R$ 1.530,00 &nbsp; (D) R$ 1.669,90 &nbsp; (E) R$ 1.800,00",
    dicas: [
      "No SAC, a amortização é a mesma em todas as parcelas: A = SD₀/n.",
      "A prestação é amortização + juros, e o juro do 1º mês incide sobre o saldo devedor inicial: J₁ = SD₀·i."
    ],
    resposta: "(E) R$ 1.800,00",
    resolucao: "A = 15000/10 = 1.500; J₁ = 15000 × 0,02 = 300; P₁ = 1.500 + 300 = 1.800. (A) é só o juro; (B) é só a amortização; (C) calcula o juro sobre a amortização, e não sobre o saldo devedor; (D) é a prestação pela Tabela Price." },

  { enunciado: "Um financiamento de R$ 40.000 será pago pelo <strong>SAC</strong>, em 20 prestações mensais, à taxa de 1,5% a.m. O valor da <strong>primeira prestação</strong> é de:<br>" +
      "(A) R$ 2.000,00 &nbsp; (B) R$ 2.030,00 &nbsp; (C) R$ 2.329,83 &nbsp; (D) R$ 2.600,00 &nbsp; (E) R$ 600,00",
    dicas: [
      "Calcule primeiro a amortização constante: A = SD₀/n.",
      "Some à amortização o juro do 1º mês, J₁ = SD₀·i, com SD₀ = 40.000 e i = 0,015."
    ],
    resposta: "(D) R$ 2.600,00",
    resolucao: "A = 40000/20 = 2.000; J₁ = 40000 × 0,015 = 600; P₁ = 2.000 + 600 = 2.600. (A) é só a amortização; (B) calcula o juro sobre a amortização; (C) é a prestação pela Tabela Price; (E) é só o juro." },

  // --- Fechada: SAC, amortização ---
  { enunciado: "Um financiamento de R$ 36.000 será pago pelo <strong>SAC</strong>, em 24 prestações mensais, à taxa de 1% a.m. O valor da <strong>amortização</strong> de cada parcela é de:<br>" +
      "(A) R$ 360,00 &nbsp; (B) R$ 1.500,00 &nbsp; (C) R$ 1.515,00 &nbsp; (D) R$ 1.694,65 &nbsp; (E) R$ 1.860,00",
    dicas: [
      "Cuidado para não confundir amortização com prestação: a prestação inclui os juros, a amortização não.",
      "No SAC, a amortização é simplesmente o valor financiado dividido pelo número de parcelas."
    ],
    resposta: "(B) R$ 1.500,00",
    resolucao: "A = 36000/24 = 1.500, igual em todas as parcelas. (A) é o juro do 1º mês; (E) é a 1ª prestação (1.500 + 360); (D) é a prestação pela Tabela Price." },

  // --- Fechada: SAC, k-ésima prestação ---
  { enunciado: "Um financiamento de R$ 21.000 será pago pelo <strong>SAC</strong>, em 12 prestações mensais, à taxa de 2% a.m. O valor da <strong>5ª prestação</strong> é de:<br>" +
      "(A) R$ 280,00 &nbsp; (B) R$ 1.750,00 &nbsp; (C) R$ 1.995,00 &nbsp; (D) R$ 2.030,00 &nbsp; (E) R$ 2.170,00",
    dicas: [
      "Não precisa montar a tabela: os juros da 5ª prestação incidem sobre o saldo devedor no início do 5º mês, isto é, depois de 4 amortizações.",
      "SD₄ = SD₀ − 4·A. Depois, J₅ = SD₄·i e P₅ = A + J₅."
    ],
    resposta: "(D) R$ 2.030,00",
    resolucao: "A = 21000/12 = 1.750; SD₄ = 21000 − 4 × 1.750 = 14.000; J₅ = 14000 × 0,02 = 280; P₅ = 1.750 + 280 = 2.030. (C) usa o saldo depois de 5 amortizações (SD₅), um mês adiantado; (E) é a 1ª prestação." },

  // --- Fechada: SAC, juros totais ---
  { enunciado: "Um financiamento de R$ 16.000 será pago pelo <strong>SAC</strong>, em 8 prestações mensais, à taxa de 2,5% a.m. O <strong>total de juros</strong> pagos no financiamento é de:<br>" +
      "(A) R$ 400,00 &nbsp; (B) R$ 1.600,00 &nbsp; (C) R$ 1.800,00 &nbsp; (D) R$ 1.851,84 &nbsp; (E) R$ 3.200,00",
    dicas: [
      "No SAC, os juros caem sempre a mesma quantia de um mês para o outro (A·i) — eles formam uma PA.",
      "Calcule o primeiro e o último juro (J₁ = SD₀·i e Jₙ = A·i) e use a soma da PA: S = n(J₁ + Jₙ)/2."
    ],
    resposta: "(C) R$ 1.800,00",
    resolucao: "A = 16000/8 = 2.000; J₁ = 16000 × 0,025 = 400; J₈ = 2000 × 0,025 = 50. Total = 8 × (400 + 50)/2 = 1.800. (E) supõe que o juro fica em 400 todo mês, ignorando que o saldo cai; (D) é o total de juros pela Tabela Price." },

  // --- Fechadas: Price ---
  { enunciado: "Um financiamento de R$ 15.000 será pago pela <strong>Tabela Price</strong>, em 6 prestações mensais, à taxa de 3% a.m. O valor da <strong>prestação</strong> é de aproximadamente:<br>" +
      "(A) R$ 2.500,00 &nbsp; (B) R$ 2.768,96 &nbsp; (C) R$ 2.950,00 &nbsp; (D) R$ 2.985,79 &nbsp; (E) R$ 450,00",
    dicas: [
      "No Price a prestação é constante e vem do fator de recuperação de capital.",
      "P = SD₀ · i(1+i)ⁿ / [(1+i)ⁿ − 1]. Calcule (1,03)⁶ primeiro."
    ],
    resposta: "(B) R$ 2.768,96",
    resolucao: "(1,03)⁶ ≈ 1,1941; P = 15000 × 0,03 × 1,1941 / 0,1941 ≈ 2.768,96. (A) é só 15000/6, sem juros; (C) é a 1ª prestação do SAC (2.500 + 450); (E) é o juro do 1º mês." },

  { enunciado: "Um financiamento de R$ 50.000, pela <strong>Tabela Price</strong>, em 36 prestações mensais de R$ 1.660,72, tem taxa de 1% a.m. A <strong>amortização da 1ª parcela</strong> é de:<br>" +
      "(A) R$ 500,00 &nbsp; (B) R$ 1.160,72 &nbsp; (C) R$ 1.388,89 &nbsp; (D) R$ 1.660,72 &nbsp; (E) R$ 2.160,72",
    dicas: [
      "A prestação é dividida em juros + amortização.",
      "Calcule o juro do 1º mês (J₁ = SD₀·i) e subtraia da prestação: A₁ = P − J₁."
    ],
    resposta: "(B) R$ 1.160,72",
    resolucao: "J₁ = 50000 × 0,01 = 500; A₁ = 1.660,72 − 500 = 1.160,72. (A) é o juro; (C) é 50000/36, a amortização que valeria no SAC; (D) é a prestação inteira; (E) soma o juro em vez de subtrair." },

  { enunciado: "Um financiamento de R$ 9.000, pela <strong>Tabela Price</strong>, a 2% a.m., é pago em 12 prestações de R$ 851,04. O <strong>total de juros</strong> pagos é de aproximadamente:<br>" +
      "(A) R$ 180,00 &nbsp; (B) R$ 1.170,00 &nbsp; (C) R$ 1.212,48 &nbsp; (D) R$ 2.160,00 &nbsp; (E) R$ 10.212,48",
    dicas: [
      "No Price, como todas as prestações são iguais, o total pago é simplesmente n × P.",
      "Os juros totais são o que foi pago além do valor financiado: n·P − SD₀."
    ],
    resposta: "(C) R$ 1.212,48",
    resolucao: "Total pago = 12 × 851,04 = 10.212,48; juros = 10.212,48 − 9.000 = 1.212,48. (E) é o total pago, não os juros; (B) é o total de juros pelo SAC; (D) supõe juros de 180 em todos os meses." },

  { enunciado: "Um financiamento de R$ 25.000, pela <strong>Tabela Price</strong>, a 2% a.m., em 10 prestações de R$ 2.783,16. Os <strong>juros da 6ª parcela</strong> são de aproximadamente:<br>" +
      "(A) R$ 262,37 &nbsp; (B) R$ 283,16 &nbsp; (C) R$ 500,00 &nbsp; (D) R$ 2.283,16 &nbsp; (E) R$ 2.520,79",
    dicas: [
      "No Price, as amortizações formam uma PG de razão (1+i): A_k = A₁·(1+i)^(k−1).",
      "Calcule A₁ = P − SD₀·i, depois A₆ = A₁·(1,02)⁵. Os juros são o que sobra: J₆ = P − A₆."
    ],
    resposta: "(A) R$ 262,37",
    resolucao: "J₁ = 500; A₁ = 2.783,16 − 500 = 2.283,16; A₆ = 2.283,16 × (1,02)⁵ ≈ 2.520,79; J₆ = 2.783,16 − 2.520,79 ≈ 262,37. (E) é a amortização da 6ª parcela, não os juros; (C) é o juro do 1º mês; (D) é a 1ª amortização." },

  // --- Fechadas: conceituais ---
  { enunciado: "Sobre a <strong>Tabela Price</strong>, assinale a alternativa <strong>correta</strong>:<br>" +
      "(A) A amortização é a mesma em todas as parcelas.<br>" +
      "(B) Os juros de cada parcela aumentam ao longo do financiamento.<br>" +
      "(C) A prestação é constante; ao longo do tempo, os juros diminuem e a amortização aumenta.<br>" +
      "(D) O saldo devedor cai mais rápido que no SAC, nas primeiras parcelas.<br>" +
      "(E) A prestação diminui a cada mês, acompanhando o saldo devedor.",
    dicas: [
      "Lembre o que é fixo em cada sistema: no SAC é a amortização, no Price é a prestação.",
      "Se a prestação é fixa e os juros incidem sobre um saldo que cai, o que acontece com a parte que sobra para amortizar?"
    ],
    resposta: "(C)",
    resolucao: "No Price, P é fixa; como os juros incidem sobre um saldo cada vez menor, eles caem, e a amortização (P − J) cresce. (A) e (E) descrevem o SAC; (B) é o inverso; (D) é falso: no início o Price amortiza pouco, então o saldo cai mais devagar que no SAC." },

  { enunciado: "Para um financiamento com o <strong>mesmo</strong> capital, a <strong>mesma</strong> taxa e o <strong>mesmo</strong> prazo, comparando SAC e Price, é <strong>correto</strong> afirmar que:<br>" +
      "(A) a 1ª prestação do SAC é menor que a do Price, e o SAC paga menos juros no total.<br>" +
      "(B) a 1ª prestação do SAC é maior que a do Price, e o SAC paga menos juros no total.<br>" +
      "(C) a 1ª prestação do SAC é maior que a do Price, e o SAC paga mais juros no total.<br>" +
      "(D) os dois sistemas pagam exatamente o mesmo total de juros.<br>" +
      "(E) a última prestação do SAC é maior que a do Price.",
    dicas: [
      "No SAC, a amortização já começa alta; no Price, a prestação inicial é quase toda juros.",
      "Quem amortiza mais rápido reduz o saldo devedor mais cedo — e os juros incidem sobre o saldo."
    ],
    resposta: "(B)",
    resolucao: "No SAC, a amortização alta desde o início torna a 1ª prestação mais pesada, mas reduz o saldo mais rápido, gerando menos juros no total. No Price, o saldo fica mais alto por mais tempo, gerando mais juros. (E) é falso: a última prestação do SAC é a menor de todas." },

  // --- Abertas ---
  { enunciado: "Um financiamento imobiliário de R$ 48.000 será pago pelo <strong>SAC</strong>, em 24 prestações mensais, à taxa de 1,5% a.m.<br>" +
      "(a) Qual a amortização mensal e o valor da 1ª prestação?<br>" +
      "(b) Qual o valor da 13ª prestação?<br>" +
      "(c) Qual o total de juros pagos no financiamento?",
    dicas: [
      "(a): A = SD₀/n e P₁ = A + SD₀·i.",
      "(b): antes da 13ª prestação já houve 12 amortizações, então SD₁₂ = SD₀ − 12·A; o juro da 13ª incide sobre esse saldo.",
      "(c): os juros formam uma PA de J₁ = SD₀·i até J₂₄ = A·i. Use S = n(J₁ + Jₙ)/2."
    ],
    resposta: "(a) A = R$ 2.000,00 e P₁ = R$ 2.720,00; (b) P₁₃ = R$ 2.360,00; (c) R$ 9.000,00",
    resolucao: "(a) A = 48000/24 = 2.000; J₁ = 48000 × 0,015 = 720; P₁ = 2.720. (b) SD₁₂ = 48000 − 12 × 2000 = 24.000; J₁₃ = 24000 × 0,015 = 360; P₁₃ = 2.000 + 360 = 2.360. (c) J₂₄ = 2000 × 0,015 = 30; total = 24 × (720 + 30)/2 = 9.000." },

  { enunciado: "Um financiamento de R$ 12.000 será pago pela <strong>Tabela Price</strong>, em 8 prestações mensais, à taxa de 2% a.m.<br>" +
      "(a) Calcule o valor da prestação.<br>" +
      "(b) Calcule os juros, a amortização e o saldo devedor final dos meses 1 e 2.<br>" +
      "(c) Calcule o total de juros pagos.",
    dicas: [
      "(a): P = SD₀ · i(1+i)ⁿ / [(1+i)ⁿ − 1], com (1,02)⁸ calculado antes.",
      "(b): em cada mês, J = SD_anterior × i, A = P − J e SD_novo = SD_anterior − A.",
      "(c): o total pago é 8 × P; os juros são o que excede os R$ 12.000."
    ],
    resposta: "(a) P ≈ R$ 1.638,12; (b) mês 1: J = 240,00, A = 1.398,12, SD = 10.601,88; mês 2: J = 212,04, A = 1.426,08, SD = 9.175,80; (c) ≈ R$ 1.104,96",
    resolucao: "(a) P = 12000 × 0,02(1,02)⁸ / [(1,02)⁸ − 1] ≈ 1.638,12. (b) J₁ = 12000 × 0,02 = 240; A₁ = 1.398,12; SD₁ = 10.601,88. J₂ = 10601,88 × 0,02 ≈ 212,04; A₂ = 1.426,08; SD₂ = 9.175,80. (c) 8 × 1.638,12 = 13.104,96; juros = 13.104,96 − 12.000 = 1.104,96." },

  { enunciado: "Uma família precisa financiar R$ 60.000 em 12 meses, a 1% a.m., e está em dúvida entre SAC e Tabela Price.<br>" +
      "(a) Calcule a 1ª prestação em cada sistema.<br>" +
      "(b) Calcule o total de juros pagos em cada sistema.<br>" +
      "(c) Se a renda da família no início do contrato for apertada, qual sistema é mais indicado? Qual o custo dessa escolha?",
    dicas: [
      "(a): no SAC, P₁ = SD₀/n + SD₀·i; no Price, use a fórmula do fator de recuperação de capital.",
      "(b): no SAC, os juros formam uma PA (soma n(J₁ + Jₙ)/2); no Price, juros = n·P − SD₀.",
      "(c): compare a 1ª prestação (o que pesa no início) com o total de juros (o que pesa no fim)."
    ],
    resposta: "(a) SAC: R$ 5.600,00; Price: ≈ R$ 5.330,93; (b) SAC: R$ 3.900,00; Price: ≈ R$ 3.971,16; (c) Price, pagando ≈ R$ 71,16 a mais de juros",
    resolucao: "(a) SAC: A = 5.000, J₁ = 600, P₁ = 5.600. Price: P = 60000 × 0,01(1,01)¹² / [(1,01)¹² − 1] ≈ 5.330,93. (b) SAC: J₁ = 600, J₁₂ = 50, total = 12 × 650/2 = 3.900. Price: 12 × 5.330,93 − 60.000 ≈ 3.971,16. (c) O Price tem a 1ª prestação menor (≈ R$ 269 a menos), o que alivia o orçamento no início; o custo é pagar ≈ R$ 71,16 a mais de juros no total, porque o saldo devedor cai mais devagar." },

  { enunciado: "Um empréstimo de R$ 5.000 será pago pela <strong>Tabela Price</strong>, em 4 prestações mensais, a 3% a.m.<br>" +
      "(a) Calcule a prestação.<br>" +
      "(b) Traga cada uma das 4 prestações para a data zero (valor presente) e some os resultados.<br>" +
      "(c) Explique por que essa soma dá (praticamente) o valor emprestado.",
    dicas: [
      "(a): use P = SD₀ · i(1+i)ⁿ / [(1+i)ⁿ − 1].",
      "(b): a prestação do mês k vale hoje P/(1,03)^k. Calcule para k = 1, 2, 3 e 4.",
      "(c): lembre de onde vem a fórmula do Price — qual condição foi usada para deduzi-la?"
    ],
    resposta: "(a) P ≈ R$ 1.345,14; (b) 1.305,96 + 1.267,92 + 1.230,99 + 1.195,14 ≈ R$ 5.000,01; (c) a fórmula vem justamente da condição SD₀ = soma dos valores presentes das prestações",
    resolucao: "(a) P = 5000 × 0,03(1,03)⁴ / [(1,03)⁴ − 1] ≈ 1.345,14. (b) 1345,14/1,03 ≈ 1.305,96; /1,03² ≈ 1.267,92; /1,03³ ≈ 1.230,99; /1,03⁴ ≈ 1.195,14; soma ≈ 5.000,01. (c) A prestação Price é definida exatamente para que o valor presente das n prestações seja igual ao valor financiado (soma de uma PG de razão 1/(1+i)). O centavo de diferença vem do arredondamento." }
];
